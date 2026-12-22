ASHRAM HOME HEALTHCARE — WEBSITE (PRE-LICENSE VERSION)
======================================================

Upload ALL files in this folder to the GitHub repo (replacing the old index.html).
Vercel will redeploy automatically. index.html is the home page.

Settings live in config.js. The header, footer and pop-up form markup is
repeated in each .html page, so change it in all five.

FILES
  index.html, about.html, careers.html, contact.html, privacy.html  ... the pages
  styles.css   ... design
  main.js      ... interactive features (forms, map, guided steps)
  icons.svg    ... logo and icons, shared by every page
  config.js    ... SETTINGS: the only file you need for launch-day changes
  og-image.png ... preview image when the link is shared

LAUNCH-DAY CHECKLIST (all in config.js)
  1. Phone/fax ready?        Fill in  phone: "(850) ..."  and  fax: "..."
                             -> call buttons appear everywhere automatically
  2. Forms delivering?       Create a free form at formspree.io, paste its URL
                             into  formEndpoint: "https://formspree.io/f/..."
                             (until then, forms ask visitors to email instead)
  3. AHCA license granted?   Publish the full site from the branch
                             wording-design-cleanup. Do not flip  licensed  here:
                             this version leaves out services, referrals, coverage
                             and the service area on purpose (s. 408.812, F.S.).
                             Florida also requires the license number in
                             advertising (s. 400.464), so add it to the footer.
  3b. Joint Commission       Change  accredited: false  ->  accredited: true
      accreditation granted?  -> removes the Joint Commission pending notices
  2b. Résumé uploads:       Need a Formspree plan with file uploads (Personal or
                             higher). Staying on the free plan? Set
                             resumeUploads: false  (applicants are asked to email
                             their résumé instead).
  4. New domain + email?     Change  email: "..."  in config.js

ONCE THE DOMAIN IS LIVE
  - Have the privacy policy (privacy.html) reviewed before launch
  - Set up a Google Business Profile for the Pensacola office
