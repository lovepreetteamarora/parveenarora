# Google Business Profile reviews

ParveenArora.ca reads the Team Arora Mississauga Google Business Profile through the same Google API service as the TeamArora.com homepage. The OAuth credentials stay on the Team Arora server with the existing systemd review service.

The Team Arora WordPress plugin `teamarora-mississauga-review-display.php` exposes the fixed-profile review display at `https://www.teamarora.com/wp-json/teamarora/v1/mississauga-review-display`. It uses the existing theme review provider and returns the same bounded sample (up to 10 recent cards), with the profile's Google rating and total. Its response uses `Cache-Control: private, no-store`. It cannot select another profile or invoke Google account operations.

ParveenArora.ca reads the display server-side on demand. The Team Arora service refreshes after 10 minutes and this application holds a five-minute in-memory copy per running instance. On a feed outage, the personal site retries after one minute and may show the previous successful feed for up to one hour. If no usable feed exists, the page links visitors directly to Google. Neither application writes the review payload into build artifacts.

Run `npm run test:reviews` for the display contract, validation, and refresh behavior. With the app running, check `/#google-reviews` for the Mississauga profile, Google attribution, the current rating and count, disclosure controls, and read/write links.
