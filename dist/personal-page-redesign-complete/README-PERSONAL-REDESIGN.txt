PERSONAL PAGE REDESIGN — CONSOLIDATED CODEX HANDOFF
=================================================

Purpose
-------
A proposed redesign of interest.html as a warm, editorial personal journal:
meditation and Dhamma; Hindi literature and books; Hindustani music; AI-assisted
visual art; journeys and outdoor life; and everyday interests.

Files in this package
---------------------
- interest-redesign.html  Replacement-page candidate (not yet live).
- personal-page.css       New page-scoped stylesheet.
- README-PERSONAL-REDESIGN.txt  This handoff guide.

Integration
-----------
1. Copy interest-redesign.html to a staging file in the website root, e.g.
   interest-preview.html. Do not overwrite the live page before review.
2. Copy personal-page.css into the same website root.
3. Keep the existing style.css, app.js, navigation, footer conventions, and
   referenced ./media assets. The page intentionally reuses them.
4. Preview on desktop and mobile. When approved, replace interest.html with
   the redesigned HTML and update the canonical URL if the staging filename
   was used. Keep the stylesheet version query string in sync when editing.

Important compatibility details
-------------------------------
- Existing Dhamma quotation element IDs are retained:
  epigraph-original, epigraph-translation, epigraph-source,
  epigraph-transliteration-wrap, epigraph-transliteration, epigraph-next,
  epigraph-status. These are used by the existing app.js rotation behaviour.
- Global style.css and app.js are reused. New CSS is scoped under .personal-page
  and should not alter the other site pages.
- Existing image paths (Pagoda.png, 4pillars.png, Sangeet.png,
  Exploration.png) are retained as temporary/established assets.

Content and curation plan
-------------------------
1. Meditation & inner life: retain the Vipassana/Goenka description and Dhamma
   verse. The quotation is now a quieter supporting feature, not the whole
   page's identity.
2. Literature, poetry & books: retain the Chhayawaad/Mahadevi Verma material;
   include a growing reading shelf for Mahadevi Verma, Jaishankar Prasad's
   Kamayani, and a future physical-library catalogue. Add only short, selected
   quotations or notes; do not publish full copyrighted book scans.
3. Music: frame this as a listener's notebook, with listening paths and links
   to artists/recordings. Do not imply the site owner is a performer.
4. Visual art & experiments: a new section for selected AI-assisted artwork.
   The four graphic panels in this draft are abstract CSS collection markers,
   NOT actual artworks. Replace them with a curated selection from the owner's
   archive when available. Suggested themes: Abstract & geometric; Dreamscapes;
   Nature & imagined worlds; Visual experiments. Add title/year/short note only
   where supplied or confirmed by the owner. Identify the work as AI-assisted.
5. Journeys & outdoors: retain the outdoor-interest copy and the photo-gallery
   insertion point. Replace the temporary Exploration.png cover with a strong
   personal photograph after the hard-disk curation. Add optimised copies of
   selected photos and concise captions; preserve full-resolution originals
   outside the public website.
6. Life beyond the desk: retain sports, film/series interests and selected
   everyday/family moments. Family and especially child-related photos should
   be selected sparingly and with privacy in mind.

Visual direction
----------------
- Preserve the site's existing muted green / paper / gold palette and typography.
- Editorial rhythm, generous whitespace, responsive layouts, quiet captions.
- No dashboard-like card overload and no unnecessary animation.
- AI art and personal photography are distinct collections: artwork is what
  the owner has imagined/created; photography documents lived moments.

Before publishing
-----------------
- Check all links, image alt text, keyboard navigation, mobile layout, and
  reduced-motion behaviour.
- Confirm image rights/privacy and captions with the owner.
- The HTML is a prototype for Codex integration, not an instruction to deploy
  immediately. The owner's curated photographs and AI artwork are still to be
  supplied/selected.
