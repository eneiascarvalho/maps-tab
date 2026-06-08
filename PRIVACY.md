# Privacy Policy — Maps Tab

_Last updated: 2026-06-06_

**Maps Tab — Quick Maps button for Search** ("the extension") is designed with privacy as a first principle.

## What data does the extension collect?

**None.**

The extension does not collect, store, transmit, sell, or share any personal information, browsing history, search queries, IP addresses, cookies, or any other user data.

## What does the extension do with my search query?

When you open a search results page, the extension reads the query that is already visible in the page URL (the `q` parameter) **locally, inside your browser**, only to build a link to a map search for that same query. The query never leaves your device through the extension. The map link is only opened in a new tab if **you** click the injected "Maps" button.

## Network requests

The extension does not make any network requests on its own. It does not contact any server, analytics service, or third party. The only network activity that happens as a result of using the extension is the standard navigation that occurs when you click the "Maps" button and your browser loads the map page, exactly as if you had typed the URL yourself.

## Permissions

The extension requests **no special Chrome permissions** (no `storage`, no `tabs`, no `cookies`, no host permissions beyond the specific search domains needed to inject the button via `content_scripts`).

## Remote code

The extension does **not** load or execute any remote code. All logic ships in the package reviewed by the Chrome Web Store.

## Children

The extension is not directed at children and does not knowingly collect any data from them (or from anyone — see above).

## Contact

For any privacy question, please open an issue in the project's public repository or contact the developer through the Chrome Web Store support link of the listing.
