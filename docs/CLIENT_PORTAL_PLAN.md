# Client portal: research and plan

Status: **plan only, nothing built.** Written Dec 10, 2026 for Melissa to review before any work starts.

Goal: clients of M Creative Studio sign in to their own private page to see their project, approve work, get files and pay invoices. Melissa runs all of it from inside Life Hub.

---

## 1. What clients expect from a portal (research)

Across the 2026 portal roundups and agency tools, the same four things come up every time:

| Need | What it means in practice |
|---|---|
| **Status** | "Where is my project?" answered without emailing. Stage, next step, due dates. |
| **Approvals** | Review a design and press Approve or Request changes, with a note. A record of who approved what and when. |
| **Files** | The latest version, clearly marked. Previews of images and PDFs. Clients can upload their own (logos, photos, copy). |
| **Invoices** | Open and paid invoices in one place, with a Pay button. |

Nice to have, often in the paid tools: intake questionnaire, contract signing, messages, booking calls, branded look and own web address.

## 2. Build it into Life Hub, or buy a tool?

| | Build into Life Hub (recommended) | Buy a portal tool |
|---|---|---|
| Monthly cost | About $0 extra (Supabase and GitHub Pages already in place). Maybe ~$0–20/mo for an email sender if volume grows. | Roughly $9–60/mo (Moxie, SuperOkay, Dubsado, HoneyBook, SuiteDash, Copilot, Agiled). Prices vary; check live. |
| Your data | One place. Clients, projects, invoices already live in Business. | Copied into a second system; two places to keep up to date. |
| Look | Exactly your studio's look. | Their template with your logo. |
| Contracts, e-signature, card payments | Not built in. Use Stripe payment links for paying; keep signing in a tool you already use. | Usually included. |
| Time to start | A few working sessions, in phases. | Same day. |

**Recommendation: build it.** Life Hub already has the hard parts: Supabase logins by emailed link, private file storage, row-level security, and a working "shared space" pattern from the Family page. Business already has clients, projects, tasks and invoices. The portal is mostly a *window* onto records you already keep, plus an approvals flow.

Buy instead if you want contracts, e-signatures and card payments all in one box right away and are fine paying monthly and keeping two systems.

## 3. How it would work

### The two sides

1. **Client portal** (what the client sees): a separate, small page, for example `portal.html` next to the app, in your studio's brand. Clients never see Life Hub.
2. **Portal manager** (what you see): a new **Portal** tab inside Business in Life Hub, plus a **Portal** section on each client profile.

### Logging in

- Client gets an invite email with a sign-in link. No password to remember (same as how you sign in now).
- Each client login is tied to one client record. A client with two contacts can have two logins on the same client.
- You can switch a client's access off at any time (for example when the project ends) without deleting anything.

### What is shared, and what is never shared

Nothing a client sees comes straight from your private hub. You choose what to **publish** to the portal:

- Private (never visible): your notes, estimated value, lead stage, money pages, everything else in Life Hub.
- Published (visible to that client only): project name, stage, next step, due date, milestones, files you mark as shared, items sent for approval, invoices you mark as sent.

This mirrors the Family page: private data stays in `docs`; shared data goes in its own table that only members can read.

## 4. Client portal pages (outline)

Kept to the Life Hub look rules: section heading with a line under it, toggle-button navigation, items as boxes of equal size, faded charcoals and off-whites, works on a phone.

1. **Welcome / Overview**: greeting, each active project as a box with stage, a progress bar, next step and due date. "Waiting on you" box at the top when something needs approval or an upload.
2. **Approvals**: each item shows preview, version number, "Approve" and "Request changes" (with a note). After answering, it shows who decided and when.
3. **Files**: two groups, *From the studio* (final and in-progress files, latest version marked) and *From you* (client uploads, e.g. logo, photos, copy). Images and PDFs preview.
4. **Invoices**: open and paid, amount, due date, "Pay" button (Stripe payment link) and a printable invoice.
5. **Messages** (phase 3, optional): simple thread per project, so feedback is not lost in email.
6. **Intake form** (phase 3, optional): a questionnaire you send at the start (brand, audience, colours, deadlines).

## 5. Portal manager in Life Hub (outline)

**Business > Portal tab**

- **Needs your attention**: approvals answered, new client uploads, new messages, invoices paid.
- **Clients with access**: box per client, active or off, last sign-in, "Invite" and "Turn off access" (with Confirm).
- **Preview as client**: see exactly what a client sees before you send the link.

**On each client profile (Business > Clients > client)**

- Portal section: logins (name + email), invite/resend, access on/off.
- Per project: "Show in portal" switch, which fields show, milestones.
- Per file: "Share with client" switch.
- "Send for approval" button on a file: creates an approval item and emails the client.
- Invoices: when status is set to Sent it appears in the portal; paste the Stripe payment link once.

**Notifications to you**: the existing push notification function (`supabase/functions/notify`) can tell you when a client approves, uploads or pays.

## 6. Technical plan (for building)

Reuses the Family-space pattern (`supabase/migrations/20261124000000_family_space.sql`).

New tables (one migration):

| Table | Purpose |
|---|---|
| `portal_clients` | One row per client: `id`, `owner` (you), `client_id` (the Life Hub client record), `name`, `active`. |
| `portal_members` | Which login belongs to which client: `portal_client_id`, `user_id`, `email`, `display_name`, `invited_at`, `last_seen`. |
| `portal_docs` | Published items: `portal_client_id`, `coll` (`p_projects`, `p_files`, `p_approvals`, `p_invoices`, `p_messages`, `p_uploads`), `id`, `data`. |

Security rules (row-level security):

- A client login can read only `portal_docs` rows for its own `portal_client_id`, and only while `active` is true.
- Clients can **write** only: their answer on an approval, uploads, messages. Nothing else.
- You (owner) can read and write all portal rows.
- Files: storage path `files/portal/<portal_client_id>/<id>`, same membership check as family files.
- Helper checks run as `security definer` functions in the `private` schema, as the family ones do.

Logins and invites:

- Sign-ups are closed by the `block_signups` trigger. Change it to allow an email only if it is on an invite list (`private.invites`), instead of dropping and recreating the trigger each time.
- A new edge function `portal-invite` (runs with the server key, only callable by you) adds the invite and sends the sign-in email.
- **Email sending:** Supabase's built-in email is rate-limited and meant for testing. Before clients use it, connect a proper email sender (custom SMTP such as Resend or Postmark, often free at this volume) and send from your studio domain.
- Life Hub must refuse to open for client logins (they go to `portal.html`), and the portal page must refuse your own login except in "Preview as client".

Hosting and address:

- Simplest: `portal.html` on the same GitHub Pages site as Life Hub.
- Nicer: your own address such as `portal.mcreativestudio.ca`. Needs a DNS record at your domain host. One GitHub Pages site can only have one custom domain, so this may mean a small second repository just for the portal page.
- Add the portal address to Supabase's allowed redirect URLs.

Payments:

- Stripe payment links per invoice (no card details ever touch your site). Optional later: Stripe tells Supabase when an invoice is paid, so it marks itself paid in Life Hub.

## 7. Phases

| Phase | What you get | Rough size |
|---|---|---|
| **1. Foundation** | Tables, security rules, invite-only logins, email sender, empty branded `portal.html` with sign-in, Portal section on client profile to invite and switch access. Security tested with a test client login. | Largest phase |
| **2. Core portal** | Overview, Files (both directions), Approvals, Invoices with payment links. "Needs your attention" in Business. Push notifications. | Medium |
| **3. Extras** | Messages, intake questionnaire, "Preview as client", own web address, Stripe paid-status sync. | Small pieces, pick and choose |

Each phase ends with the smoke test passing, screenshots in light, dark and phone width, and a real sign-in test with a test client account, before it goes to `main`.

## 8. Decisions needed from you

1. **Build or buy?** (Recommendation: build.)
2. **Address:** same site as Life Hub for now, or your own `portal.` address from the start?
3. **Phase 1 + 2 together, or phase 1 first?**
4. **Payments:** Stripe payment links OK? Or another processor you already use (Square, PayPal, e-Transfer instructions only)?
5. **Contracts and signing:** keep in a separate tool, or wanted in the portal later?
6. **Look:** Life Hub look, or your M Creative Studio brand colours and logo on the portal?

## Sources

- [DesignRush: 10 best client portal software tools 2026](https://www.designrush.com/agency/it-services/trends/client-portal-software)
- [Agiled: best client portal software for designers 2026](https://agiled.app/blog/best-client-portal-software-for-designers) (vendor-written)
- [Plutio: best client portal software for freelancers](https://www.plutio.com/freelancer-magazine/best-client-portal-software-for-freelancers)
- [Agency Handy: client portal for design agencies](https://www.agencyhandy.com/client-portal-for-design-agencies)
- [Kitchen: client portal software for agencies](https://kitchen.co/)
- [Airtable: client-facing creative approval portal](https://www.airtable.com/use-cases/client-facing-creative-approval-portal)
- [Rocket: approval and billing portal for agencies](https://www.rocket.new/blog/build-an-approval-and-billing-portal-for-modern-agencies)
- [Supabase for B2B SaaS](https://www.supabase.com/solutions/b2b-saas)
- [Supabase RLS policy design patterns](https://dev.to/mahdi_benrhouma_fe1c6005/supabase-rls-policy-design-patterns-beyond-the-basics-1g1h)
- [Multi-tenant RLS with membership tables (LockIn)](https://dev.to/blackie360/-enforcing-row-level-security-in-supabase-a-deep-dive-into-lockins-multi-tenant-architecture-4hd2)
- [point-source/supabase-tenant-rbac](https://github.com/point-source/supabase-tenant-rbac)
