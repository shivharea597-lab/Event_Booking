# Events Ease

## Project files
- `index.html` — page structure and content
- `style.css` — all styles extracted from the original `<style>` block
- `script.js` — JavaScript extracted from the original `<script>` block

## Run
Open `index.html` in a modern browser. The Google Fonts and Font Awesome assets are loaded from CDNs, so an internet connection is needed for those external fonts/icons.

## Code review notes
- The JavaScript block was extracted intact and passed Node.js syntax validation.
- The original page's CSS and JavaScript have been separated without intentionally changing their logic.
- The app uses browser `localStorage` for some user/demo state and contains no `fetch()` or `XMLHttpRequest` calls. Therefore, features that imply real authentication, server-side booking/payment, or persistent multi-user data should be treated as front-end/demo behavior unless a backend is connected.
