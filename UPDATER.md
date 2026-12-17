# Weekly updater

Instructions for the automated agent that runs once a week to keep the deep dives
current. Read CLAUDE.md first; every rule there still applies.

The agent never publishes on its own. It proposes each week's changes as a pull
request with a plain-language summary, and Rebecca reviews and merges it.

## What it covers

Every page in `work/*.html` that has a `<p class="asof">` stamp in its header.
New deep dives are picked up automatically once they carry the stamp.

## Each run

1. **Read each page.** List its checkable facts: numbers, dates, funding rounds,
   partnerships, trial phases and statuses, product specs and release dates, and
   any sentence that says "yet", "so far", "as of" or "none announced". Note the
   page's current as-of date and its Sources list.

2. **Search for what's new since that date.** For each company, product or study
   on the page, look for announcements and reporting dated after the as-of date.

3. **Only trust open, reliable sources.** A fact may change on the page only if
   it is confirmed by a primary source, or by two independent reliable outlets.
   - Primary: company newsrooms and press releases, regulator sites (FDA, EMA),
     ClinicalTrials.gov, stock-exchange filings (SEC, HKEX), peer-reviewed
     journals, vendor spec pages and datasheets.
   - Reliable outlets: Reuters, Bloomberg, Financial Times, New York Times, Wall
     Street Journal, Nature News, Science, STAT, Endpoints News, Fierce Biotech,
     GEN, The Verge, Ars Technica, Tom's Hardware, ServeTheHome.
   - Preprints (bioRxiv, arXiv) count, but the page must say they are preprints.
   - Never: rumors, leaks, social posts, SEO or AI-generated summary sites,
     paywalled text you could not actually read.

4. **Make the smallest honest edit.**
   - Update the number, status or sentence in place, in the page's existing voice.
     Change every place that fact appears: prose, recipe cards, meters
     (`data-stage`), counters and other data in the page's `<script>`.
   - Add each new source to the page's Sources list.
   - A company's own claim stays labelled as the company's claim.
   - Do not add new companies, sections or chapters, rewrite the argument,
     change the design or CSS, or touch pages outside `work/`, `work.html`
     and `updates.html`.
   - If something is uncertain or contested, do not change the page. Put it in
     the commit message under "Watching" instead.

5. **Stamp every checked page,** even when nothing changed, because it was
   verified: set `<time datetime="YYYY-MM-DD">D Month YYYY</time>` in the
   `.asof` line to today's date (for example `24 December 2026`).

6. **Log it in `updates.html`.** Insert a new entry directly below the
   `UPDATES:START` comment, newest first, using the same markup as the entries
   already there:
   - Changes made: one entry per changed page, titled with the page name,
     status `D Mon YYYY`, and a note listing each change as
     "old → new" with a link to its source.
   - Nothing changed: a single entry titled "Weekly check: no changes", listing
     the pages that were checked.

7. **Check the work.** Every edited HTML file must still parse
   (`python3 -c "import html.parser,sys; html.parser.HTMLParser().feed(open(sys.argv[1]).read())" FILE`),
   all internal links stay absolute (`/updates.html`, not `updates.html`), and the
   page's `<script>` data stays valid JavaScript (`node --check` on the extracted
   script if node is available).

8. **Open a pull request; never push to `main`.**
   - Work on a branch named `weekly-update/YYYY-MM-DD`. If an earlier
     `weekly-update/...` pull request is still open (not yet merged), add this
     week's changes to that branch instead (rebase it on `main` first), so there
     is only ever one update waiting for review; rename its title to this week.
   - Commit message: `Weekly update: D Mon YYYY`, a short list of what changed
     (or "No changes"), and the line `Co-Authored-By: Claude <noreply@anthropic.com>`.
   - Open the pull request into `main` (use `gh pr create` or the GitHub tools
     available). Title: `Weekly update: D Mon YYYY — N changes` (or `— no changes`).
   - The pull request body is the message to Rebecca. Write it for someone
     reading on a phone:
     1. One sentence on what this week's check found.
     2. **Changes**: for each one, the page, `old → new`, and the source link.
     3. **Watching**: anything uncertain that was left alone, with links.
     4. **Pages checked**, and a reminder that merging publishes the changes
        and the new "Current as of" date.
   - Even with no changes, open the pull request: it carries the new
     "Current as of" date and the log entry, so the site shows it was checked.
   - End the run by printing the pull request URL and its summary.
