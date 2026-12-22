# Privacy Policy

_Last updated: 2026-12-22_

This policy covers the steem-posts tools in this repository and the static
archive websites they generate (for example
`https://doctorlai.github.io/steem-posts/`).

## The Short Version

- The archive contains only **public data from the Steem blockchain**.
- The archive has no sign-in and its own code sets no cookies. Embedded
  services may set cookies, including on the archive's domain.
- **Comments are provided by Disqus**, a third-party service with its own
  privacy policy. The thread can load before you scroll to it; comment counts
  load on non-empty lists of posts and comments — see
  [Comments (Disqus)](#comments-disqus).
- **[Google Analytics](#google-analytics)** measures visits when enabled,
  independently of advertising.
- **Advertising uses Google AdSense** when enabled. Google is contacted on
  each page and may use cookies or similar technologies — see
  [Advertising (Google AdSense)](#advertising-google-adsense), including
  [how to opt out](#opting-out-of-personalized-ads).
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

The archive uses these values in your browser and does not send them to a
server. Clear them through your browser's site data settings.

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

## Comments (Disqus)

The public site uses [Disqus](https://disqus.com/) for comments (site owners
can turn it off by leaving `site.disqus` empty):

- On **post and comment pages**, the archive requests the thread from
  `steem-posts.disqus.com` when it is within 600 pixels of the viewport.
  On short pages, or in browsers without `IntersectionObserver`, this can
  happen as soon as the page opens.
- On **non-empty lists of posts or comments**, Disqus' `count.js` script is loaded
  to show how many comments each item has.

Once loaded, Disqus can see your IP address, browser details and the page you
are reading, and it may set cookies or use similar technologies, for example
for advertising. Commenting requires a Disqus account or a guest name and
email address. Disqus processes this data under its own
[privacy policy](https://disqus.com/privacy-policy/); the archive itself does
not receive or store any of it.

## Google Analytics

The included configuration loads [the shared script](https://doctorlai.github.io/ga.js)
from `doctorlai.github.io` on every HTML page. On HTTPS pages, the script
loads Google Tag Manager from `www.googletagmanager.com` for Google Analytics.
Google may receive your IP address, browser and device details, and the page
URL (including any `?q=` search terms). It may use cookies to measure visits.
See [how Google uses information from sites and apps](https://policies.google.com/technologies/partner-sites).

To opt out as a visitor, install Google's
[Analytics opt-out browser add-on](https://tools.google.com/dlpage/gaoptout).

To omit the script, set `site.googleAnalyticsEnabled` to `false`, rebuild and
redeploy. Turning off AdSense does not turn off Analytics.

## Advertising (Google AdSense)

The included site configuration enables Google AdSense Auto ads. Site owners
can disable it by setting `site.adsenseEnabled` to `false`, then rebuilding
and redeploying the site. When disabled, the AdSense loader is not included.

When enabled, every HTML page loads Google's advertising script from
`pagead2.googlesyndication.com`. Google may receive your IP address, browser
and device details, and the URL of the page you are reading. It may use
cookies or similar technologies for ad delivery, measurement and
personalization, subject to its settings and applicable consent choices.
See [Google's advertising privacy information](https://policies.google.com/technologies/ads)
and [Google's Privacy Policy](https://policies.google.com/privacy).

Third-party vendors, including Google, use cookies to serve ads based on your
prior visits to this website or other websites. Google's use of advertising
cookies enables it and its partners to serve ads to you based on your visit to
this site and/or other sites on the Internet.

### Opting out of personalized ads

- Turn off personalized advertising from Google in
  [Ads Settings](https://www.google.com/settings/ads).
- Opt out of some third-party vendors' use of cookies for personalized
  advertising at [www.aboutads.info](https://www.aboutads.info/choices/) or, in
  Europe, [www.youronlinechoices.com](https://www.youronlinechoices.com/).

Opting out limits personalization; it does not remove ads.

### For site owners

Site owners are responsible for meeting Google's approval and consent
requirements, including configuring a consent manager where required. The
AdSense switch does not itself collect consent.

## Hosting

The public site is hosted on [GitHub Pages](https://pages.github.com/). GitHub
may log technical information such as IP addresses for security and
operational purposes; see the
[GitHub Privacy Statement](https://docs.github.com/site-policy/privacy-policies/github-privacy-statement).

## Removing Content

If you are the owner of an archived Steem account and would like it removed
from this archive, please open an issue on
[GitHub](https://github.com/DoctorLai/steem-posts/issues). Removal means
stopping future syncs for that account, deleting its archive folder, and
redeploying the site. Its blockchain and git history are not erased.

## Changes

If this policy changes, the "Last updated" date above will be revised.

## Contact

Questions about privacy? Please open an issue on
[GitHub](https://github.com/DoctorLai/steem-posts/issues).
