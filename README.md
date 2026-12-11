# SMWC Campus Companion

## Project overview

SMWC Campus Companion is a small static website for Saint Mary-of-the-Woods College. It provides a visual campus landing page and quick access to a daily fact, a yes/no question, local time, campus schedules, and selected campus links.

## Technologies

- HTML5 for page structure and accessible semantics
- CSS3 for custom styling, responsive sizing, and mobile layouts
- Bootstrap 5.3.8, loaded from jsDelivr for buttons and layout utilities
- Vanilla JavaScript for page interactions and time/status updates
- Google Fonts for the pixel-style typeface
- Open-Meteo Weather Forecast API for current campus-area conditions

There is no build step or package installation.

## Features

- **Welcome page:** Open `index.html` and select the SMWC logo to go to the campus page.
- **Campus page:** Use the navigation buttons to open the fact, time, and survey pages, or visit the linked campus map and news. Select the leaf button to cycle through tree colors.
- **Daily fact:** The fact page chooses a fact based on the current date.
- **Survey:** Choose Yes or No and select Vote to see a confirmation. Responses are not saved or sent to a server.
- **Time, weather, and schedules:** The time page displays the visitor's local date/time, fetches current campus-area weather from Open-Meteo, and calculates venue status using schedules stored in `script.js` and the America/Indiana/Indianapolis time zone. Weather data is refreshed every 15 minutes.

Open-Meteo weather data is attributed in the Time page under CC BY 4.0. The campus map, news, and athletics destinations are ordinary links, not API integrations.

## Run locally

1. Clone or download the repository:

   ```powershell
   git clone https://github.com/priscillaemy01-pixel/SMWCwebsite.git
   cd SMWCwebsite
   ```

2. From the project folder, start a local static server:

   ```powershell
   python -m http.server 8000
   ```

3. Open `http://localhost:8000/` in a browser.

The site also works by opening `index.html` directly, but a local server more closely matches GitHub Pages behavior. Internet access is needed for the Bootstrap and Google Fonts CDNs.

## Deploy with GitHub Pages

Live site: [SMWC Campus Companion](https://priscillaemy01-pixel.github.io/SMWCwebsite/)

1. Ensure the site files, including `index.html`, `style.css`, `script.js`, and the `image/` directory, are at the repository root.
2. Commit and push the changes to the branch you plan to publish.
3. In GitHub, open **Settings → Pages**.
4. Choose **Deploy from a branch**, select the publishing branch, and select `/(root)` as the folder.
5. Save, wait for the Pages deployment to finish, and open the published URL.
6. Check each page and asset path. GitHub Pages paths are case-sensitive, so filenames and links must match exactly.

## Future improvements

- Connect a trusted external API for current campus events, news, or dining information.
- Add a backend if survey responses should be stored and shared.
- Add automated accessibility checks and test all pages at phone, tablet, and desktop viewport sizes.
- Move schedules and daily facts into an easy-to-maintain data source.
<!-- Final project submission -->

