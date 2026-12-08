# How This Works?

## A plain-language guide to the GrantIQ workspace

Updated December 8, 2026

GrantIQ helps Vision Is Priceless find possible funding, understand which opportunities deserve attention, and organize the work of applying. It brings research and tracking into one workspace. Staff still verify requirements, decide what to pursue, and submit applications to funders.

This guide describes the current Node.js workspace and clearly identifies work that has not been connected yet. Railway hosting is paused because the subscription ended. Local use is still possible on a configured computer.

## The whole process at a glance

**Describe VIP → Collect leads → Check requirements → Explain the fit → Review the evidence → Track the application**

A foundation lead is an organization worth investigating. A grant opportunity is a particular funding program with its own requirements. A pipeline entry is the team's record of what it plans to do about an opportunity. These are related, but they are not interchangeable.

## 1. Organization profile: tell GrantIQ what VIP needs

This page supplies the background used for searching and matching:

- VIP's mission, programs, and organization type.
- Communities and locations served.
- People served, such as children, adults, and older adults.
- Funding interests and preferred award amounts.
- Preparation time and whether matching funds or a fiscal sponsor are available.
- Existing funder relationships, invitations, and funders to exclude from discovery.

For example, a program supporting school-based vision care in Northeast Florida may be more relevant than one restricted to organizations in another state.

Saving the profile recalculates opportunity assessments. Accurate, specific information makes the results more useful.

## 2. Discover grants: browse the opportunities collected

Discover is the main starting page. It presents saved opportunities with information such as the title, funder, amount when known, deadline, fit score, and eligibility status.

Search and filters help narrow the list. Opening a result shows the supporting details. Dashboard totals describe records already stored in GrantIQ; they are not a count of every grant available online.

A recently discovered record is new to this workspace. It is not necessarily a newly announced grant.

## 3. Grant details: understand why a result appears

Each opportunity has a detail page that brings together:

- The source description and original website link.
- The application link, if known.
- Eligibility information and warnings about missing facts.
- A breakdown of the fit score.
- Application requirements, known stages, and contact information.
- Source checks and staff verification history.
- The team's pipeline entry and notes.

Application guidance may identify a letter of inquiry (LOI), an invitation requirement, matching funds, a fiscal sponsor, or an existing relationship requirement. Unknown information stays unverified. GrantIQ does not invent preparation hours or guarantee that an application is accessible.

### What does the fit score mean?

The current Node scoring policy totals 100 points:

| Question | Points |
| --- | ---: |
| Does it support VIP's mission and programs? | 25 |
| Does the geography fit? | 20 |
| Does it serve the same populations? | 15 |
| Does it support the intended funding purpose? | 15 |
| Is VIP eligible and is an application route available? | 10 |
| Is the funding amount useful? | 10 |
| Is the timing workable? | 5 |

90 or above is Exceptional Fit; 75–89 is Strong Fit; 60–74 is Moderate Fit; below 60 is Lower Priority.

**A fit score is a research priority, not a probability of receiving funding.** Explicit eligibility failures override the score. Unresolved eligibility makes the score provisional. The separate confidence score describes how complete the source information is; it is not an award prediction either.

The local MiniLM model helps compare the meaning of program descriptions. Rules check other factors and explain the result. If the model is unavailable, the app uses a disclosed, more limited keyword fallback. It does not require a paid conversational AI service.

## 4. Verify source facts: record what staff have checked

From an opportunity, staff can open the verification form, select facts they have confirmed, and record the official evidence link, reviewer, supporting notes, and review expiry date.

This separates a collected claim from a staff-checked fact. If the underlying source changes or a review expires, verification needs renewal. Staff can also withdraw a review. Verification history remains available.

Always check the current funder guidelines before applying. A prior-year deadline or historical award is not proof of a current opening.

## 5. My pipeline: organize the team's work

The pipeline tracks opportunities through these stages:

**Discovered → Reviewing → Interested → Applying → Submitted → Awarded / Rejected / Skipped**

These are selectable tracking stages, not an automatic approval process. Staff update the status as work progresses.

A saved entry can include an assignee, notes, requested amount, staff application deadline, submission date, final result, estimated preparation hours, and proposed project angle.

Preparation hours and project angles are staff planning information. They are not official funder requirements. Saving an entry does not send an application or contact a funder.

## 6. Foundation watch: separate prospects from actionable grants

Foundation watch has two parts.

### Opportunity report

The report separates:

- **Actionable priorities:** strong opportunities meeting the report's eligibility and current-cycle criteria.
- **Upcoming openings:** forecast opportunities with a future opening date.
- **Invitation-only contacts:** possible relationship paths to investigate; a listed contact does not mean VIP has an invitation.
- **Important source updates:** recorded changes to opportunity facts.
- **Approaching deadlines:** qualifying posted opportunities due within 60 days.

An empty section means no stored records meet its criteria. It does not mean there are no suitable grants in the world.

### Foundation research inbox

Public-directory results and optional web-search results enter a separate inbox. Historical IRS records can point to a foundation worth researching, but do not establish current eligibility or an open application.

Staff can review a lead, add notes, cultivate or monitor it, dismiss it, or create an opportunity after identifying an actual official funding program. That new opportunity begins with unverified facts. Staff can then verify its requirements and add an approved funding page for monitoring.

Repeated matching URLs are deduplicated, and saved staff decisions are preserved. The inbox currently displays the latest 100 active leads and retains up to 5,000 saved leads.

## 7. Team research: preserve context and funder decisions

This page holds research prospects and staff decisions, such as pursue, cultivate, monitor, verify the cycle, or do not pursue. Notes help explain why a funder is or is not worth approaching. A research review date is not a grant deadline.

The existing-funder list is important because VIP does not want familiar funders repeatedly presented as new discoveries. Exclusions guide discovery separately from legal eligibility.

Existing funders may still matter for renewals and relationship management. A complete renewal-management system is not built yet. The longer-term goal is a clearer connection among existing funders, priority prospects, and verified programs.

A new public installation does not automatically contain VIP's private notes, donor amounts, or research files.

## 8. Data sources: see where information comes from

| Source | What it contributes | Current limitation |
| --- | --- | --- |
| Grants.gov | Government opportunity announcements and details | Does not represent all foundation funding |
| Approved public funding pages | Information from configured official pages | Requires terms review and configuration; access restrictions are respected |
| ProPublica / IRS directory records | Historical foundation research prospects | Not proof of current grant availability |
| Brave Search | Broader foundation-oriented web leads | Connection implemented; needs an authorized key and appropriate storage rights |
| Candid | Potential foundation and opportunity information | Not connected; VIP's API entitlement needs confirmation |

GrantIQ does not automatically crawl every website or bypass logins. Its current Node approved-page adapter handles one opportunity per configured page. Ethan's separate work adds support for listing pages containing multiple opportunities.

### Search now and recurring searches

Staff can request a search or choose a 3-, 6-, 12-, or 24-hour schedule. Data sources shows search activity, the most recent result, next scheduled time, and errors or partial results. Searches require both an available worker and an enabled schedule.

A partial result means some collection succeeded and some did not. A failed source does not mean previously saved grants should disappear. A changed polling timestamp alone is not a meaningful grant update.

On a local computer, the app must remain open and the computer must be awake and online. Hosted searches require an active server. Railway hosting is currently paused, so unattended hosted searching should not be promised.

## 9. Export: take a working list out of GrantIQ

CSV export produces a spreadsheet-friendly list of opportunities, including scores, eligibility, source links, deadlines, and selected pipeline fields. It can support a meeting or a separate review.

**An export is not a full database backup.** It does not preserve every workspace setting, research record, and verification history. Handle exported notes as internal information.

## 10. What runs behind the screen?

| Part | Plain-language role |
| --- | --- |
| Browser | Displays the pages and forms staff use |
| Node.js and Express | Run the application and process requests |
| Search worker | Checks configured sources when a search is due |
| Matching rules and MiniLM | Compare opportunities with VIP's profile and explain the ranking |
| SQLite locally / PostgreSQL when hosted | Remember the workspace and saved work |
| GitHub | Stores application code and its change history; it is not the staff database |
| Railway | Runs the hosted application and database when service is active |

API keys are private access credentials for external services. The application reads them from private server settings. Staff should never put them into GitHub, research notes, or presentation files.

The hosted app currently uses a shared staff password. Individual accounts and roles are not implemented. Normal grant research and tracking happen in the browser; maintaining deployments, backups, and integrations still requires a technical owner.

### Where the code lives

For a teammate following the project files:

- `node/routes/` handles page requests and saved forms.
- `node/ui/` and `node/public/` define the interface and styling.
- `node/discovery.js` coordinates recurring searches.
- `node/sources.js` and `node/foundation-discovery.js` connect to sources.
- `node/grant-watch.js` defines the current scoring policy.
- `node/matching.js` checks eligibility and evidence.
- `node/store.js` reads and saves the workspace.
- `node/tests/` checks important application behavior.
- `railway.json` and `Dockerfile.railway` describe the hosted build.

The older Python application remains under `grantiq/`. It is a separate implementation, not an extra server required by the Node app.

## 11. How Ethan's work fits in

[Ethan's draft pull request](https://github.com/jaimeso7/GrantIQ/pull/4) adds IRS Form 990-PF research, foundation views, an optional monthly refresh, and a listing-page scraper to the Python version.

Its research examines historical foundation giving and compares grant purposes with relevant programs. It can provide useful evidence for identifying prospects without a paid LLM API. Processing filing archives still uses time, computing resources, and storage.

These additions have been reviewed but are not integrated into the Node workspace described here. Bringing them together is a development task, not simply turning on a setting. Historical giving must remain distinct from verified current opportunities.

## 12. Opening and using the local workspace

1. Open the GrantIQ project folder on your computer.
2. Run `Start-GrantIQ-Node.cmd` and keep its window open.
3. Visit [GrantIQ locally](http://127.0.0.1:3000).
4. Check the organization profile and source status before researching.
5. Review an opportunity, verify useful facts, and record the next action in the pipeline.

Local and hosted data are separate. Do not assume the local app contains all previous hosted edits. Check backup and recovery access for the hosted database before relying on those records.

## 13. What is working, and what remains?

**Implemented in the Node code:** profile-based matching, grant discovery, approved single-page monitoring, public foundation prospecting, evidence review, pipeline tracking, CSV export, and recurring-search controls.

**Requires setup or confirmation:** an active hosted service, a verified database backup process, authorized broader-search credentials, current official source configurations, and observed successful scheduled runs.

**Not yet integrated or built:** Ethan's Python foundation pipeline and listing scraper in Node, Candid API access, automatic email alerts, individual staff accounts, and comprehensive funder renewal management.

The practical measure of success is whether VIP finds useful opportunities with less staff effort. Track time spent reviewing a lead, duplicate or irrelevant results, verified application paths, and actual operating costs. Staff judgment remains part of the process.
