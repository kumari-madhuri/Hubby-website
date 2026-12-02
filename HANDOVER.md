# Website stewardship — 15 November 2026

## Repository and deployment

- Repository: `/Users/kaushlendrakumar/Desktop/rThreads/Website`; edit `dist/`.
- Public site: `https://k-kumar.netlify.app/`; GitHub remote `https://github.com/kumari-madhuri/Hubby-website.git`, branch `main`.
- Deployment: review and commit from **Website**, then push `main` to the existing GitHub–Netlify integration. Do not point GitHub Desktop at `Website/dist`. Netlify dashboard settings have not been inspected.
- **This November pass is local only: no commit, push or deployment.** The user explicitly requested no deployment without established authorization. Modified voice-protocol copies predate this pass; leave them alone.
- Before this pass the live `app.js` matched local HEAD `e4cad1f` exactly. The October handover describes older state; Git history preserves it.
- Previous archived chat: **website steward**, `019dcfd3-551c-7d02-9c40-63b1750fded0`.

## Source and preview

This remains plain HTML/CSS/JavaScript with no new dependencies. Publication data and rendering functions live in `dist/app.js`.

After changing publication data, run `node scripts/render-publications.cjs`. This refreshes the complete year-grouped HTML list and all scholarly JSON-LD in `dist/work.html`. Run with `--check` to detect a stale generated list. Both static and interactive rendering use the same source and functions.

Preview command:
`python3 -m http.server 8765 --bind 127.0.0.1 --directory /Users/kaushlendrakumar/Desktop/rThreads/Website/dist`

Current preview: `http://127.0.0.1:8765/index.html#research-teaching`; publications: `http://127.0.0.1:8765/work.html#selected-works`.

## November changes

- Added three compact homepage video cards using the author's verified YouTube thumbnails, stored locally. No embedded players or new scripts. Research videos are linked from Research; the oscillator demonstration is linked from Academics/Teaching.
- Grouped all 19 scholarly works into eight reverse-chronological years, including proceedings. Search and topic filters preserve year groups; all publications are readable without JavaScript. Filter buttons expose their selected state.
- Audited 13 journal/proceedings records against Crossref publisher metadata and the thesis against DataCite. Corrected the 2015 oscillator and 2018 doubled-Moyal titles, Harold C. Steinacker's name, and CQG citation formatting. Preserved existing DOI/arXiv/notebook links.
- `arXiv:2610.33848` is now **submitted for the XLIII WGMP proceedings**, as directly confirmed by the author. No acceptance or publication is claimed. The CV's corresponding wording was synchronized; its three-page build and page renders passed.
- Research introduction now identifies the two broad programmes while retaining the four-direction map. Personal prose, the design and the approved proceedings Figure 1 remain unchanged. Footers/cache versions: 15 November 2026 / `20261115a`.

## Status decisions and next work

- The author confirmed that the first Helstrom paper is accepted in J. Phys. A, then explicitly asked to **defer the website/CV status update until the DOI is available**. Its existing preprint entry was deliberately retained. Update that same record, without duplicating it, when the author supplies the DOI.
- The author explicitly confirmed **neither black-hole paper is accepted**. Both remain preprints. Do not rely on the conflicting older coordinator shorthand describing one as published.
- Keep unpublished research and editorial correspondence private. Use the canonical `../Voice_Protocol.md` (v4 read this pass) before prose edits.
- Syntax, static/interactive catalogue parity, all year groups, search/filter cases, structured data and local links/case/anchors passed. Browser automation failed to attach, and the Chrome fallback stalled; the user asked to finish without more retries. **Desktop/mobile visual QA remains unverified for this pass.** The local server returned HTTP 200.
- Temporary baselines, authoritative metadata and check logs: `/private/tmp/website-steward-2026-11-15/`. No report or private manuscript was added to `dist/`.
- Final external-link audit: 96 unique destinations; 89 returned success. Six publisher/profile/IMDb links restrict automated access (403/999); the old Navodaya Ranchi school link timed out. No definitive 404 was found. All three YouTube links and their author-channel metadata were verified.

## 15 November follow-up: video library and spacing

The author approved the homepage videos and requested a more prominent Research video section, including existing recorded talks, plus tighter publication spacing. Research now has `#research-videos` before the map: two compact explainer links with thumbnails and three recorded-talk links. The recorded talks are generated from `TALKS` by `scripts/render-publications.cjs`; changing that data and rerunning the script updates both resources. The old one-line hero links were removed. Homepage card markup and appearance remain unchanged.

The excessive publication gap came from the global `section { padding: 4rem 0; }` applying to nested year groups. `.publication-year-group` now explicitly uses `padding: 0`; year gaps, heading margins, filter-box spacing and map-section padding are also reduced. No publication metadata or statuses changed. Cache version is `20261115b`. Catalogue, static rendering, local-link, video-count and whitespace checks passed. These changes remain local; visual browser QA was not repeated after the earlier connection failures.

## 2 December 2026: new files reviewed

The personal-page work is in `dist/interest.html` with scoped styles in `dist/personal-page.css`. Source photographs remain outside the Website repository in `../Website_media_review/2026-12-02-incoming/`; `IMG_9260.HEIC` contains GPS metadata. Selected, metadata-stripped derivatives are in `dist/media/`; the source files were not changed. No real family camera photos are included. Current HEAD and `origin/main` were `2f2ad67` when this handover was written. The live Netlify state has not been checked. Do not commit, push or deploy without explicit publication authorization. The browser preview is `http://127.0.0.1:8877/interest.html` while the local server is running.

The November 24 angular-momentum video script (`Videos/V004_Angular_momentum/`) remains an outline, with no hosted recording. It is private production material and has not been added to the site. Recent application packets and the black-hole manuscript revision are likewise not website updates. The J. Phys. A acceptance entry remains deferred per the author's earlier instruction until a DOI is available; black-hole preprints remain preprints.

No publication facts changed in this pass. No new commit, push, or deployment was made. The author has pushed the earlier staging commit; local source changes are pending review.

### 2 December follow-up: personal copy and curated media

- Updated the homepage profile and personal-page copy to use direct, specific first-person prose. Replaced four empty visual-art collection cards with two actual shortlisted AI images, both labelled as AI-generated; added the real shelf titles visible in the edited bookshelf image. Removed the empty travel-gallery placeholder.
- Removed the invented YouTube search links from Music. The only YouTube links left on Personal are direct song links already present in the supplied/current page material.
- Replaced the tall notebook scan with three compact page previews: Mahadevi Verma’s “Gillu” page, Goethe’s “Suleika Nameh” page and the marked page 72 of *Kāmāyanī*. Their crops remove the Mac edge; selecting a preview opens the larger page in an in-page lightbox (`dist/personal-gallery.js`).
- Removed the previously selected four-line poem at the author's direction. The replacement poem still needs a confirmed transcription before it is typeset in Devanagari; do not restore the first selection.
- Removed the Swiss group photo and the temporary family note from the Personal page at the author's direction. Keep real family camera photos and family-life copy off the page. The author separately requested a gallery of supplied AI-generated artwork; that artwork is labelled as AI-generated.
- Removed the entire “Life beyond the desk” section and its navigation link at the author's direction. Keep this part of life off the site.
- The author said additional media may arrive; recheck `personal-gallery-shortlist/` before closing the gallery task. Changes remain local and uncommitted. No push or deployment has been authorized.

### 2 December 2026: restored library and photo galleries

- Expanded the book shelf into six clickable entries using the supplied `Mera Parivar` page, marked *Kāmāyanī* spread, Goethe spread, two handwritten notebook pages, and the photographed shelf. The modal opens the larger page; public reading links remain on the three printed works.
- Added an eight-image personal photo gallery from solo portraits, outdoor/travel images, and a blackboard portrait. Three are featured on the page; the rest open in the gallery. Real family camera photos are excluded.
- Added a 13-image AI-art gallery from supplied artwork, including the user’s imagined family scenes. Excluded the private career/astrology/mood collages. Two previously shortlisted works remain featured.
- Restored longer personal reflections on poetry and music from the earlier page copy. Trimmed laptop edges from the new book spreads and re-encoded new derivatives without EXIF metadata; originals remain unchanged.
- Local preview: `http://127.0.0.1:8877/interest.html`. These changes are local only. No commit, push, or deployment was made or authorized.

### 2 December 2026: notebook reading and gallery controls

- The library now shows one notebook preview (page 1); page 2 is only represented by selected transcriptions. The notebook detail has a “Read selected passages” dialog for entries 1, 3, 4 and 8, set in the existing Tiro Devanagari Hindi font. Ambiguous handwritten words are marked `[अस्पष्ट]` pending review against the source.
- Added previous/next buttons, arrow-key navigation and image counts to the shared image viewer for AI artwork, personal photographs and library pages. No family camera images were added.
- Consolidated the outdoor copy into one short paragraph beneath a single heading.
- Current local preview: `http://127.0.0.1:8878/interest.html`. Changed `dist/interest.html`, `dist/personal-gallery.js` and `dist/personal-page.css`. Work remains local and uncommitted; do not push or deploy without explicit publication authorization. Review the marked transcription uncertainties before any publication.

### 2 December 2026: Personal page opening layout

- Reworked the first screen around the existing personal bridge photograph, with the title and existing introduction over the image. “Beyond the Equations” stays on one line at 1440×900; the page index follows the image, and the global navigation remains unchanged.
- Tightened section spacing and named the literature feature “A Reader’s Desk.” Kept the existing sections and avoided adding a “Life” section, per the owner's privacy boundary.
- Reviewed desktop (1440×900) and narrow (390px / 500px) Chrome renders. Current local preview is `http://127.0.0.1:8878/interest.html`; changes remain local and unpublished.
