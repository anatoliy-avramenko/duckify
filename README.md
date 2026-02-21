# 🦆 Duckify

A Chrome extension that replaces every whole-word occurrence of "duck" (case-insensitive) with 🦆 on every webpage.

## Local Testing

1. Open Chrome and go to `chrome://extensions`
2. Enable **Developer mode** (top-right toggle)
3. Click **Load unpacked** and select this `duckify/` folder
4. Visit any page containing the word "duck" — it should now show 🦆

## Publishing to the Chrome Web Store

1. Zip the `duckify/` folder: `zip -r duckify.zip duckify/`
2. Go to the [Chrome Web Store Developer Console](https://chrome.google.com/webstore/devconsole)
3. Pay the one-time $5 developer registration fee (if not already done)
4. Click **New Item**, upload `duckify.zip`
5. Fill in the store listing (name, description, screenshots)
6. Submit for review (typically 1–3 business days)

## Notes

- Uses Manifest V3 (required for new Web Store submissions)
- No special permissions required — only content script injection
- Runs at `document_end` (after DOM is ready)
- Skips `<script>`, `<style>`, `<textarea>`, and `<input>` elements
