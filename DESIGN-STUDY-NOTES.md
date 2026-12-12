# Independent Publishing: Audit, Design Studies & Twenty-Year Architecture

> [!NOTE]
> **Live Prototypes Running Locally:** All eleven working prototype pages are live right now at **http://127.0.0.1:8420/** (served outside the sandbox so your browser can load all self-hosted `.woff2` fonts cleanly) inside [independent-publishing-studies](file:///C:/Users/craig/.gemini/antigravity/scratch/independent-publishing-studies/index.html). None of your live websites or GitHub repositories have been modified.

---

## 1. Forensic Audit of Your Existing Websites & Repositories

Before designing anything, I inspected your live production domains, RSS/Atom feeds, stylesheets, and public GitHub repositories under `walkercraig`. That inspection revealed several concrete issues actively working against your writing right now.

### Summary Matrix: Production vs. GitHub

| Publication | Live Production Stack | GitHub Repository Status | Key Findings on Live Site |
| :--- | :--- | :--- | :--- |
| **Craig Walker** (`walkercraig.com`) | **Jekyll 3.10.0** on GitHub Pages (`royce` theme) | Public (`walkercraig/walkercraig`, `master` branch, 136 posts from 2016–2026, `27.9 MB`) | **Zero writings appear on the homepage.** Visitors see only a *"Hello & Welcome"* blurb and a Mailchimp form; all 136 posts are hidden behind a hamburger drawer linking to `/tags/index.html` anchors. |
| **Almanack** (`almanack.blog`) | **Jekyll 3.10.0** on GitHub Pages (cloned from `walkercraig`) | Public (`walkercraig/almanack`, `master` branch, 4 posts, `28.6 MB` carrying inherited `walkercraig` assets) | **Zero essays appear on the homepage.** Live homepage body links hardcode staging URLs (`walkercraig.github.io/almanack/about/`). Menu link `/tags/index.html#comment` fails to match capitalized `Commentary` tag. Posts to the **exact same Mailchimp list ID (`7bd2f97cd8`)** as `walkercraig.com` without publication tags. |
| **Chicago Journal** (`chicagojournal.com`) | **Ghost 6.83** on Ghost(Pro) (`Source` theme) | Private on GitHub (returns `HTTP 404` unauthenticated; separate Jekyll codebase per your brief) | Homepage displays recent writing well, **but** loads **Monumetric programmatic ad scripts** (`monu.delivery`, including inline `300x250` ad divs injected two paragraphs into your Nov. 2026 municipal finance essay), dead Universal Analytics (`UA-57750504-7`), three competing sans-serif font loads (`Inter`, Google Fonts `Roboto`, Bunny Fonts `Roboto`), Ghost Portal, and 2023 AP wire stubs beneath your 4,500–13,000 word original essays. |

### Specific Technical & Editorial Debt Uncovered

1. **Fragile OneDrive Image Hotlinks (`1drv.ms`):** Your recent 2025–2026 posts on `walkercraig.com` (*The Author is Dead. Long Live the Author.*) and `almanack.blog` (*Held in Usufruct*, *The Ships are at the Shore*, *On Being an American in 2025*) embed `<img src="https://1drv.ms/i/c/...">` personal share URLs—even when local copies exist in `assets/images/posts/`. OneDrive share redirects periodically expire or break in email clients and RSS readers, directly threatening twenty-year archival permanence.
2. **Browser-Synthesized Faux Bold on Sorts Mill Goudy:** Both Jekyll sites load `fonts.googleapis.com/css?family=Sorts+Mill+Goudy:400,400i,600,600i`. Barry Schwartz's *Sorts Mill Goudy* **has no `600` or `700` weight**—only `400` Roman and `400` Italic exist. Whenever a heading or `<strong>` tag calls for `600` or `bold`, browsers artificially smear the glyphs horizontally, blunting Goudy's serifs.
3. **Theme-Induced Placeholder Art:** On *On Being an American in 2025*, your caption candidly admits: *"This image, which can rightly be described as AI slop, is merely a placeholder..."* That happens when a card/hero theme punishes text-only essays by making unillustrated posts look broken. A typography-first design completely eliminates the obligation to manufacture artwork when words are the entire point.
4. **Small Markup Bugs Worth Cleaning in Migration:** Both Jekyll sites load duplicate `gtag.js` scripts, jQuery (`3.3.1` / `4.0.0`) + FontAwesome (`12` icon calls) for static pages, and render a broken social link (`https://github.com/{\n `) in the drawer menu.

---

## 2. Challenging Your Assumptions (Candid Editorial Pushback)

You asked to be challenged wherever an idea might prove pretentious, tedious to maintain, or uncomfortable to read. Six honest observations:

### 1. Full-Article Typesetting in `iA Writer Quattro`: Wonderful at 1,200 Words, Fatiguing at 5,000+ Words
*iA Writer Quattro* is far superior to true monospace (`Courier`) because its duospace/quattrospace proportions widen `m`/`w` and narrow `i`/`l`. Tuned properly (**`17.2px` desktop / `15.8px` mobile**, **`1.74` line-height**, **`38.5rem` measure**, flush-left spaced paragraphs), it is genuinely pleasant for **personal letters, notebook entries, and 500–2,000 word essays**—which is why I made it the default prose voice for **Craig Walker**.

However, your *Chicago Journal* investigations routinely run **4,500 to 13,100 words** with 15–49 footnotes. Over twenty minutes of continuous reading, Quattro's wide advance widths and open letter-spacing require slightly more horizontal eye saccades per sentence than a renaissance book serif. For 3,000+ word essays on *Almanack* and *Chicago Journal*, **Sorts Mill Goudy** (`20–20.5px`, `1.60–1.62` leading) forms tighter word-bouquets and produces noticeably less reading fatigue. Use the **All Sorts Mill Goudy** vs. **All iA Writer Quattro** toggle on [chicago-journal/article.html](file:///C:/Users/craig/.gemini/antigravity/scratch/independent-publishing-studies/chicago-journal/article.html) (*Open Chicago's Books*, 4,540 words) and [craig-walker/letter.html](file:///C:/Users/craig/.gemini/antigravity/scratch/independent-publishing-studies/craig-walker/letter.html) (*Trying to Leave the Room Without a Sound*, 1,220 words) to test this directly with your own eyes.

### 2. Improve on Hitchens in Three Specific Ways
Pat Dryburgh's Hitchens theme gets the big things right: calm centered proportion, small-caps navigation, a quiet contents table, and refusal to compete with the prose. Do **not**, however, inherit its three weakest implementation choices:
- **Drop the floating card & box-shadow:** Hitchens wraps `.post` in a stark white sheet with `box-shadow: 12px 18px 24px rgba(0,0,0,0.1)` over `#fede00` yellow. Setting type directly on continuous warm rag paper (`#F9F8F3`, `#FBFAF6`, `#F4F4F2`) is calmer and avoids the container look you dislike.
- **Avoid `text-align: justify` on the web:** Hitchens justifies body paragraphs without hyphenation dictionaries, creating distracting white "rivers" on phone screens (especially in wider-set faces like *iA Writer Quattro*). Left-aligned (ragged-right) prose with classical `1.5em` book indentation (in *Sorts Mill Goudy*) or clean paragraph spacing (in *Quattro*) reads better on every screen size.
- **Load true Italic & Bold cuts:** Stock Hitchens only ships `eb-garamond-v9-latin-regular` and relies on browser-faked italics and bold. Our prototypes self-host all authentic Roman, Italic, Medium, SemiBold, and Bold WOFF2 cuts under SIL OFL and lock `font-synthesis-weight: none` on *Sorts Mill Goudy*.

### 3. Handwritten Marginalia: Keep It Rare and Inline-Capable, Never a Routine Layout Dependency
Your instinct to reject handwriting fonts is spot-on. Going one step further: **do not design a layout that expects marginalia, and do not build scanning handwriting into your weekly workflow.** Cropping scans, removing paper backgrounds, and positioning margin anchors will quickly become the exact kind of fussy production chore that keeps you from writing—and on mobile phones (where most email subscribers click links), side margins disappear anyway.
- **Recommendation:** Reserve real scanned pencil notes or annotated documents for rare occasions (once or twice a year—for instance, a handwritten postscript added years later to a family letter on `walkercraig.com`, or an annotated municipal budget page on `chicagojournal.com`). You can toggle a realistic graphite margin-note study on and off in [craig-walker/article.html](file:///C:/Users/craig/.gemini/antigravity/scratch/independent-publishing-studies/craig-walker/article.html).

### 4. Stop Cross-Posting 150-Word Teaser Stubs onto `walkercraig.com`
Right now, `walkercraig.com` publishes 130–220 word teaser posts (*Held in Usufruct*, *It's Just Life in the Big City...*, *The Ships are at the Shore*) whose main purpose is to click over to *Almanack* or *Chicago Journal*. If `walkercraig.com` is an heirloom commonplace book for your children and grandchildren, promotional link stubs dilute its intimacy. Let `walkercraig.com` hold only complete writings that live there natively; if you want a master bibliography of everything you have written across all three sites, list cross-publication essays as single-line external references (`↗ Almanack`) in the chronological [archive.html](file:///C:/Users/craig/.gemini/antigravity/scratch/independent-publishing-studies/craig-walker/archive.html) index.

### 5. Retire the 2023 Associated Press Wire Briefs from Chicago Journal's Main Index
The bottom of `chicagojournal.com` still mixes 400-word 2023 AP wire dispatches with your 5,000-word civic commentary. Archiving or unlisting legacy wire copy (preserving URLs if externally linked, while removing them from the front page and primary contents table) immediately transforms *Chicago Journal* from a remnant news-portal experiment into a coherent, authoritative independent voice.

### 6. Keep `walkercraig.com` Completely Ad-Free
Direct local patronage fits *Chicago Journal* naturally (where your `/advertise/` rate card already frames \$150 newsletter sponsors and \$300–\$500 spotlights with admirable clarity) and works gently as a literary press underwriting note on *Almanack*. Keep `walkercraig.com` 100% free of sponsorships so your personal papers never carry commercial furniture.

---

## 3. Three Distinct Editorial Visual Identities

All three prototypes share Hitchens' restraint—zero cards, zero hero banners, zero sidebars, zero pop-ups, `< 11 KB` homepages, and 100% self-hosted SIL-OFL fonts—while establishing unmistakably different editorial postures.

| Dimension | I. Craig Walker ([index.html](file:///C:/Users/craig/.gemini/antigravity/scratch/independent-publishing-studies/craig-walker/index.html)) | II. Chicago Journal ([index.html](file:///C:/Users/craig/.gemini/antigravity/scratch/independent-publishing-studies/chicago-journal/index.html)) | III. Almanack ([index.html](file:///C:/Users/craig/.gemini/antigravity/scratch/independent-publishing-studies/almanack/index.html)) |
| :--- | :--- | :--- | :--- |
| **Editorial Archetype** | Writer's personal papers, correspondence & commonplace book | Independent civic broadsheet (distilled to a single column) | Classical American literary periodical (purest Hitchens lineage) |
| **Paper & Ink** | Cool rag `#F4F4F2` / Graphite `#282828` / `#676767` / `#B9B9B7` (strictly monochrome) | Warm newsprint `#FBFAF6` / Lampblack `#292927` | Book-wove cream `#F9F8F3` / Iron-gall `#28282A` |
| **Restrained Accents** | None | `3px` `#90C5E0` top sky-blue rule & quote bar; single `11px` `#A62736` six-pointed star, kickers & footnote refs | `#14365E` Federal navy masthead, drop cap & hovers; `#A62736` rubric diamond divider & section asterisms |
| **Masthead Posture** | Quiet, flush-left epistolary header (`38rem` measure) | Centered uppercase broadsheet nameplate + double-ruled dateline bar (`45rem` frame / `39.5rem` prose) | Centered literary title, italic motto, custom printer's rule SVG, small-caps menu (`35.5rem` book measure) |
| **Default Typography** | **iA Writer Quattro** prose (`17.2px` / `1.74`) + **Sorts Mill Goudy** titles + **IBM Plex Sans** dates | **IBM Plex Sans** (`600`/`500`) headlines, kickers, fiscal tables & notes + **Sorts Mill Goudy** prose (`20px` / `1.62`) | **Sorts Mill Goudy** Roman & Italic throughout (`20.5px` / `1.60`, `1.5em` book indent, zero faux-bold) + **IBM Plex Sans** tabular dates |
| **Short-Form Handling** | Untitled dated observations & full-text poems (*Toast 6*) right in the commonplace stream | *"From the City Desk"* left-ruled `110`-word civic notes beneath lead dispatch | *"From the Commonplace Book"* centered historical quotations & extracts |
| **Representative Long-Form Prototype** | [article.html](file:///C:/Users/craig/.gemini/antigravity/scratch/independent-publishing-studies/craig-walker/article.html) (*The Author is Dead. Long Live the Author.*) & [letter.html](file:///C:/Users/craig/.gemini/antigravity/scratch/independent-publishing-studies/craig-walker/letter.html) (*Trying to Leave the Room Without a Sound*) | [article.html](file:///C:/Users/craig/.gemini/antigravity/scratch/independent-publishing-studies/chicago-journal/article.html) (*"Where there's smoke..." Open Chicago's Books* — full 4,540 words + 49 citations + fiscal table) | [article.html](file:///C:/Users/craig/.gemini/antigravity/scratch/independent-publishing-studies/almanack/article.html) (*Held in Usufruct* — full 2,370 words + archival 1858 Lincoln clipping & election-morning gym photo) |

---

## 4. Twenty-Year Technical & Publishing Architecture

To build a system you can leave virtually untouched from **2026 to 2046**, separate **where writings live permanently** from **how emails are dispatched**.

```mermaid
flowchart LR
  subgraph Git["Plain Markdown + Self-Hosted Assets (Git)"]
    CW["walkercraig.com (Jekyll)"]
    CJ["chicagojournal.com (Jekyll)"]
    AL["almanack.blog (Jekyll)"]
  end

  subgraph Web["Public Permanent Archives (Static HTML/CSS/RSS)"]
    CWW["Open Web + /feed.xml"]
    CJW["Open Web + /rss/"]
    ALW["Open Web + /feed.xml"]
  end

  subgraph Email["One Unified Subscriber Database (Topic Tags)"]
    DB["Single Subscriber Ledger<br/>Tags: [Craig Walker] [Chicago Journal] [Almanack]"]
  end

  CW --> CWW
  CJ --> CJW
  AL --> ALW
  CWW -->|"Full-text email"| DB
  CJW -->|"Full-text email"| DB
  ALW -->|"Full-text email"| DB
```

### Concrete Technical Recommendations

1. **Standardize All Three Websites on Lean Static Jekyll (Retiring Ghost on Chicago Journal):**
   - You already run Jekyll on GitHub Pages for `walkercraig.com` and `almanack.blog` at zero hosting cost, and you already maintain a Jekyll repository for *Chicago Journal*.
   - **Why move Chicago Journal off Ghost?** Ghost's main advantages are paywall gating and built-in single-site newsletters. Because you plan to keep all three publications **free to read** and want **one shared subscriber database across three separate domains** (which Ghost cannot unify across three separate custom domains), paying for and maintaining Ghost adds recurring cost and platform lock-in without solving cross-publication subscriber preferences.
   - **100% URL Compatibility:** Crucially, both Ghost (`chicagojournal.com/:slug/`) and your Jekyll sites (`permalink: /:title/`) already use **identical root-level slug URLs** (e.g., `/comment-where-theres-smoke-open-chicagos-books/` and `/held-in-usufruct/`). Exporting Ghost's JSON + `content/images/` into Markdown `_posts/` preserves every existing article URL without breaking a single inbound link. Add `jekyll-redirect-from` only for legacy `/tag/.../` URLs.
   - **Strip Theme Dependencies:** Replace the inherited `royce` theme, jQuery, FontAwesome, Littlefoot CDN, Google Fonts, and Monumetric scripts with `< 10 KB` of self-hosted vanilla CSS (directly from these prototypes) and native HTML footnotes. Plain UTF-8 Markdown + static HTML/CSS has zero database migrations and will still build cleanly twenty years from now.

2. **One Unified Subscriber Database with Per-Publication Preferences:**
   - Currently your subscribers are split between **Ghost Members** (`chicagojournal.com`) and **one undifferentiated Mailchimp audience** (`id=7bd2f97cd8` shared by `walkercraig.com` and `almanack.blog`).
   - **Recommended Turnkey Setup — Buttondown (or Mailchimp Groups if keeping your existing account):**
     - **Option A — Buttondown (Recommended for Markdown writers):** Built specifically for independent writers; supports **one subscriber database with per-subscriber tags** (`craig-walker`, `chicago-journal`, `almanack`), simple HTML `<form>` submissions passing the checked tags (zero JavaScript embed required, identical to the correspondence slips in the prototypes), custom sending domains per tag or newsletter, RSS-to-email full-text delivery, and instant CSV/JSON export.
     - **Option B — Consolidate inside your existing Mailchimp account:** If you prefer zero vendor migration right now, add a **Mailchimp Checkbox Group** (`Publications: [ ] Craig Walker / [ ] Chicago Journal / [ ] Almanack`) to your existing audience `7bd2f97cd8`, import your Ghost members CSV tagged with `Chicago Journal`, and expose the three checkboxes on each site's HTML form (pre-checking the current site).
     - **Option C — Self-Hosted Listmonk:** Open-source single Go binary + PostgreSQL if you ever want 100% self-hosted infrastructure, though it adds server maintenance you explicitly want to avoid.

3. **Relationship Between Public Archive & Email Distribution:**
   - **Publish every piece openly at its permanent URL immediately**, and **deliver the complete, un-truncated text in the email**.
   - Never truncate emails with *"Click to continue reading on the website"*—readers treasure an email that reads like real correspondence offline. Conversely, keeping the web archive completely open (no login wall) makes every essay Effortlessly shareable when readers quote or link your work on X, Substack Notes, Facebook, or YouTube.

---

## 5. Guide to Exploring the Prototypes

Open **http://127.0.0.1:8420/** in your browser (or open [index.html](file:///C:/Users/craig/.gemini/antigravity/scratch/independent-publishing-studies/index.html); if you ever restart your machine, run [start-preview.bat](file:///C:/Users/craig/.gemini/antigravity/scratch/independent-publishing-studies/start-preview.bat)). We also recommend setting `C:\Users\craig\.gemini\antigravity\scratch\independent-publishing-studies` as your active workspace while reviewing these studies.

- **Folio Overview:** [index.html](file:///C:/Users/craig/.gemini/antigravity/scratch/independent-publishing-studies/index.html)
- **Study I — Craig Walker:** [Homepage](file:///C:/Users/craig/.gemini/antigravity/scratch/independent-publishing-studies/craig-walker/index.html) · [Archive (2016–2026)](file:///C:/Users/craig/.gemini/antigravity/scratch/independent-publishing-studies/craig-walker/archive.html) · [Long Essay (*The Author is Dead...*)](file:///C:/Users/craig/.gemini/antigravity/scratch/independent-publishing-studies/craig-walker/article.html) · [Family Letter (*Trying to Leave...*)](file:///C:/Users/craig/.gemini/antigravity/scratch/independent-publishing-studies/craig-walker/letter.html)
- **Study II — Chicago Journal:** [Front Page](file:///C:/Users/craig/.gemini/antigravity/scratch/independent-publishing-studies/chicago-journal/index.html) · [Archive & Departments](file:///C:/Users/craig/.gemini/antigravity/scratch/independent-publishing-studies/chicago-journal/archive.html) · [Lead Investigation (*Open Chicago's Books*)](file:///C:/Users/craig/.gemini/antigravity/scratch/independent-publishing-studies/chicago-journal/article.html)
- **Study III — Almanack:** [Table of Contents](file:///C:/Users/craig/.gemini/antigravity/scratch/independent-publishing-studies/almanack/index.html) · [Volumes & Colophon](file:///C:/Users/craig/.gemini/antigravity/scratch/independent-publishing-studies/almanack/archive.html) · [Current Essay (*Held in Usufruct*)](file:///C:/Users/craig/.gemini/antigravity/scratch/independent-publishing-studies/almanack/article.html)
