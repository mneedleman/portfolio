# TODOs

## About Me page

The full page is written but commented out at the top of `client/src/components/pages/AboutMe.tsx`. The page is also hidden from the site: its route in `client/src/App.tsx` and its nav item in `client/src/components/header/Header.tsx` are commented out.

### Content to write

- [ ] **Bio (2–3 short paragraphs, first person).** Replace the three `TODO` lines in the intro section:
  - How you got into software
  - The kind of work you enjoy most
  - What you're looking for next, if you're job hunting
- [ ] **Outside of work (2–3 lines).** Hobbies and interests. Replace the `TODO` in that section; keep or drop the Housemate mention.
- [ ] **Review "How I work".** Four cards drawn from the resume (mentoring, tech debt, reliability, end-to-end ownership). Reword or cut any that don't sound like you.
- [ ] **Review the timeline.** Check the dates and titles. Add your Drexel start year if you want it shown.

### Files to add

- [ ] **Headshot.** Save as `client/public/headshot.jpg`. Square crop, at least 320×320 px.
- [ ] **Résumé PDF.** Save as `client/public/MichaelNeedleman_Resume.pdf`. Anything in `client/public/` is publicly downloadable once deployed, so consider removing your phone number from this copy.

### Turn the page on

- [ ] In `AboutMe.tsx`, uncomment the planned page and delete the placeholder component below it. Move its two imports (`Link`, `LinkButton`) to the top of the file. `Card` and `PageHeader` are already imported there; `PageHeader` will become unused, so remove it.
- [ ] In `App.tsx`, uncomment the `AboutMe` import and the `/about` route.
- [ ] In `Header.tsx`, uncomment the About Me nav item.
- [ ] Run `npm run build` in `client/`, then check `/about` locally with `npm run dev` before pushing (pushing to `master` deploys).
