# Lipi & Suraaj · reception invitation

Open `public/index.html` directly, or serve `public/` locally. The artwork and interactions are inline. Web fonts load from Google Fonts, with system fallbacks. The RSVP requires the configured Pages Function and only confirms successful saves.

## Before sending to guests

1. Set `config.coordinates` in `public/index.html` to the confirmed entrance latitude and longitude separated by a comma. Until then, the map searches for Artillery Mess, New Delhi.
2. Create a private Google Sheet with an empty tab named `RSVP`. In Apps Script, paste `sheets.gs` and add script properties `SHEET_ID` (the spreadsheet ID) and `RSVP_SECRET` (a fresh random secret). Deploy as a web app that runs as the owner and accepts requests from anyone. The handler checks the secret before accessing the sheet.
3. Use this folder as the Cloudflare Pages project root and `public` as the output folder, with no build step. Include `functions` in the deployment. Set encrypted bindings `SHEETS_URL` (the deployed web app URL ending in `/exec`) and `RSVP_SECRET` (same value as above). Keep these out of the HTML.
4. Deploy, submit a test reply and change the answer using the same phone number. Verify the private sheet shows a single updated row, then remove the test row. The form uses phone number as the response key, treating ten digits as Indian numbers. It does not verify number ownership or return guest records.
