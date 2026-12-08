# Privacy Policy

_Last updated: 2026-12-08_

This policy covers the steem-posts tools in this repository and the static
archive websites they generate (for example
`https://doctorlai.github.io/steem-posts/`).

## The Short Version

- The archive contains only **public data from the Steem blockchain**.
- The website has **no accounts, no cookies, no analytics and no tracking**.
- Your language and theme choices are stored **only in your browser**.
- Images and embedded videos are loaded **directly from their original hosts**,
  which can see your IP address.

## Data in the Archive

The sync service copies posts, comments and public profile information
(display name, about text, location, website, profile and cover image URLs)
that their authors published on the Steem blockchain. It does not collect any
other personal data. Content on a public blockchain cannot be deleted there,
but an archived account can be removed from this archive — see
[Removing Content](#removing-content).

## Local Storage

The website remembers your preferences in your browser's `localStorage`:

| Key                 | Purpose                          |
| ------------------- | -------------------------------- |
| `steem-posts:lang`  | The language you selected        |
| `steem-posts:theme` | Your theme (auto / light / dark) |

These values never leave your device. Clear them at any time through your
browser's site data settings.

## Third-Party Content

To stay faithful to the original posts, the website does not copy images:

- **Images and avatars** are hot-linked from their original hosts (for example
  `steemitimages.com` or `imgur.com`). Your browser requests them directly, so
  those hosts can see your IP address and user agent. Images are requested with
  `referrerpolicy="no-referrer"`, so the page you are reading is not disclosed.
- **Embedded videos and audio** (e.g. YouTube, Vimeo, SoundCloud, 3Speak) are
  loaded from their providers when a page with an embed is opened.
- **Links** to Steemit and other sites are ordinary links; nothing is loaded
  until you click them.

## Hosting

The public site is hosted on [GitHub Pages](https://pages.github.com/). GitHub
may log technical information such as IP addresses for security and
operational purposes; see the
[GitHub Privacy Statement](https://docs.github.com/site-policy/privacy-policies/github-privacy-statement).

## Removing Content

If you are the owner of an archived Steem account and would like it removed
from this archive, please open an issue on
[GitHub](https://github.com/DoctorLai/steem-posts/issues). The account folder
will be deleted and the site rebuilt; note that the content remains on the
Steem blockchain and in the git history.

## Changes

If this policy changes, the "Last updated" date above will be revised.

## Contact

Questions about privacy? Please open an issue on
[GitHub](https://github.com/DoctorLai/steem-posts/issues).
