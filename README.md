# PHYS 152 Final Field Notes

An unofficial, algebra-based study companion for the UH Manoa Fall 2026 PHYS 152 syllabus and Young & Adams, *College Physics*, 11th edition (chapters 17-30).

Open `index.html` directly for offline study. Start with the guided half-life lesson, try a new problem, and revisit the recall prompt later. The chapter library introduces the vocabulary before showing equations. Use chapter practice or the diagnostic to identify what to revisit. Practice questions are original, not instructor exam questions.

The landing page, lesson steps, chapter library, chapters, exams and tools are separate static HTML documents. GitHub Pages serves the committed output directly. Edit `pages.tmpl` for the shared shell and hand-written pages, or `chapters.js`, `cram.js` and `catalog.cjs` for chapter content. Run `node build.cjs` to regenerate the HTML. The quiz and half-life clock use `study.js`; no build or internet connection is needed to study. For a local server, run `python -m http.server 8766` here and visit `http://localhost:8766`.

Inspired by the [ICS 311 Study Hub](https://chungjon-netz.github.io/ICS-311-Slop/) exam-block organization and practice tools. Use this before the exam, not during it.

The Equation Atlas and cumulative sheet share formula data in `equations.cjs`. After editing, run `node build.cjs` and `python render-crib.py` (Python Playwright plus local Chrome) to refresh `phys152-crib.pdf`. The sheet is a study aid, not an allowed printed exam aid.

The separate `notebook.html` edition uses the same sheet generator with plain black handwriting on white. Its font, Margin Pencil, is built from the original centerlines in `pencil-strokes.txt` with a continuous 400–740 weight axis and contextual lowercase alternates. If changing the lettering, install Python `fonttools` and run `python make-pencil.py` first. Then run `node build.cjs` and `python render-crib.py --notebook` to rebuild the offline HTML and `phys152-notebook.pdf` without changing the typeset PDF. Re-render both PDFs when changing shared course content.

The cover and chapter index draw visual inspiration from [Awwwards' editorial collections](https://www.awwwards.com/awwwards/collections/). The starter lesson cites the IES practice guide and UNC Learning Center for its worked-example, retrieval and spaced-review sequence.

Margin Pencil 2 redraws A–Z, a–z and 0–9 with short pen lifts, upright stems and equal-width digits. The original outlines are not tracings. Lettering and layout references: Kasuga's *Go Go! Encyclopedia Girls*, [page 1](https://commons.wikimedia.org/wiki/File:Wikipe-tan_manga_page1.jpg) (compact lettering beside the figures) and [page 2](https://commons.wikimedia.org/wiki/File:Wikipe-tan_manga_page2.jpg) (pen accents versus regular dialogue), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/); and Kitazawa Rakuten's [Tagosaku and Mokube](https://commons.wikimedia.org/wiki/File:Tagosaku_to_Mokube_no_Tokyo_Kenbutsu.jpg) for the spacing of small captions. No panel images or Japanese glyphs are distributed with the font.
