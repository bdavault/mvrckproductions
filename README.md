# MVRCK Productions: Wix design migration

This package recreates the saved Wix site as independent HTML and CSS for GitHub Pages, using the logo, portrait, production artwork, biography, credits, links, and award text visible in the Wix draft on November 22, 2026. This is a recreation rather than a Wix export. The page uses a system serif font in place of Wix's Ogg font.

Open index.html locally to review. Contact Me opens contact.html. The contact form creates a message in the visitor's email app and does not send or store messages on a server. The visitor must send the email themselves. A direct business email link is also available. No Wix forms, Wix analytics, or other Wix services are included.

Home and contact layouts adapt to mobile. The contact page follows the supplied Wix screenshot with an oversized dark serif heading, a red theater background, stacked fields, a centered white panel, and a full width burgundy Submit button. It uses a similar theater photograph rather than the original Wix image. The form still opens an email draft and explains that behavior below Submit. The award and nomination wording is carried over from the user's Wix draft, not independently verified. No Wix content, settings, publication status, or DNS records were changed.

All artwork used by the site is included under assets, so the new site does not load artwork from Wix. The film poster was reduced in size for web use. Contact submissions remain in the user's own mail app until sent.

This package is prepared but not published. GitHub requires sign in to upload and enable Pages.

## Free GitHub Pages setup

1. Sign in to GitHub and create a PUBLIC repository called mvrckproductions. GitHub Free requires a public repository for Pages hosting.
2. Extract this ZIP. Upload the contents of this folder directly to the repository root, including index.html, contact.html, contact.js, styles.css, favicon.svg, CNAME, .nojekyll, blank-5.html, and the assets folder. Do not upload only the ZIP or place index.html inside another folder.
3. Commit the files to main.
4. Open repository Settings > Pages. Under Build and deployment select Deploy from a branch, main, and /(root), then Save.
5. Verify your domain in your GitHub account's Pages settings using the TXT record GitHub supplies. See the official verification guide below.
6. In the repository's Settings > Pages, confirm Custom domain is mvrckproductions.com and save it BEFORE changing DNS. CNAME in this package contains that domain.
7. At your domain's DNS provider add the following four A records for @, replacing conflicting website A records for that hostname. Preserve email MX and TXT records and other unrelated records.

| Type | Host | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | YOUR-GITHUB-USERNAME.github.io |

Replace YOUR-GITHUB-USERNAME with your actual GitHub username. The CNAME target must not include the repository name, a protocol, or a path. Remove conflicting records for www if needed. If you have old website AAAA records, update or remove them so IPv6 visitors do not reach the old host. Make changes only after reviewing existing DNS, especially if the domain already serves a website.

8. Allow DNS and HTTPS provisioning to finish, then enable Enforce HTTPS in Settings > Pages. GitHub notes DNS propagation and HTTPS availability can take up to 24 hours.
9. Visit https://mvrckproductions.com and https://www.mvrckproductions.com and check every production link on desktop and mobile.

GitHub Pages hosting is free for a public repository. Domain registration and renewal remain separate. Content and source files in the public repository are visible to everyone.

## Update the site

Edit index.html to change the text, shows, and destinations. Edit styles.css to change colors and layout. GitHub republishes after commits to the publishing branch. No backend or form service is required.

## Official GitHub documentation

* https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
* https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages
* https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site

## Contact background photo

Theater photo by Claire P on Unsplash, free under the Unsplash License.
Source: https://unsplash.com/photos/tAFPfaSVjNQ
License: https://unsplash.com/license
The included photograph is a substitute for the background shown in the Wix screenshot.
