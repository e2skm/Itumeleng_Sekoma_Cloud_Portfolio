# Itumeleng Sekoma · Cloud Trainee Portfolio

Static portfolio site covering the Nedbank Cloud Trainee learnership (July to December 2026): AWS CLF-C02, AWS SAA-C03 and the FinTrust capstone. No build step or dependencies.

## Structure

```
index.html                      Page content and structure
css/styles.css                  All styling (tokens, layout, components, responsive, print)
js/main.js                      Mobile nav, scroll-spy, reveal animation, diagram lightbox, certificate slider, print
assets/img/profile.jpg          Profile photo
assets/img/fintrust-architecture.svg   FinTrust architecture diagram
assets/img/favicon.svg          Favicon
assets/img/certificates/        25 certificate and badge images used by the slider (JPEG, max 1400px)
```

## View locally

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

## Publish on GitHub Pages

Copy the folder contents to the root of your Pages repository (for example `e2skm/Portfolio`) and push. Pages serves `index.html` as the home page.

## Certificate slider

Section 03 contains a steady-speed (45 px/s) scrolling strip of certificates. It pauses on hover/focus or with the Pause button, and each card opens an enlarged view. To add one, save the image in `assets/img/certificates/` and copy an existing `<li class="cert-item">` inside `#certTrack` in `index.html`, changing the image path, `data-full`, `data-title`, `data-meta` and caption. The loop duplicates cards automatically.

## Things to review before publishing

- Confirm the "FinTrust training repository" link (`https://github.com/e2skm/fintrust-cloud-portfolio`) matches your real repository URL and that the repository is public.
- Weeks 6, 8, 9, 10 and 12 in the week-by-week table were written from the file names in the repository index; the folders were not in the uploaded zip. Check the wording against your work.

- Add public credential verification links (for example Credly) on the two certification cards in `index.html`.
- Confirm the `fintrust-risk-system` repository is public, or remove the "GitHub repository" link.
- Check the "My contribution" and "Outcome & validation" text under section 04 describes exactly what you built and tested.
- Do not add exam scores, candidate IDs or internal screenshots.
