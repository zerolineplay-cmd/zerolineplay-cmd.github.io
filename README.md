# Zero Line — static website

Five self-contained HTML pages, one shared stylesheet and a tiny mobile-navigation script. No package installation, build tools, server code, remote fonts or JavaScript libraries needed.

## Before publishing
- Confirm that contact@zeroline.site is active and monitored, and replace the remaining business address placeholder with authorized public business details. Do not use private personal information.
- Review and finish termsandconditions/index.html and privacypolicy/index.html, including effective dates, actual entity and website/app data practices. Remove draft notices only when the text has been reviewed. These are website drafts, not a certification of legal compliance or app-store approval.
- The About and Home language describes the assumed focus on mobile game development; confirm it matches your studio.
- The site uses relative links so it works under a GitHub project subpath and on a custom domain. Folder index files support /about/, /contact/, /privacypolicy/, and /termsandconditions/ without .html extensions. Hosting may redirect non-trailing-slash routes to trailing-slash routes.
- No CNAME file is included because zeroline.site is an example domain. Once you own and configure your chosen domain, use the hosting provider's current custom-domain documentation.

## Files to upload
Extract the ZIP and place the CONTENTS at the root of your website repository, not inside an extra zero-line folder. Keep the folder layout:
index.html, about/, contact/, privacypolicy/, termsandconditions/, assets/, .nojekyll.
The .nojekyll file can be hidden by some file explorers.
 
## Local preview
From the extracted directory, run `python3 -m http.server 8000` and open http://localhost:8000/.
