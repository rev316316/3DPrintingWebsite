# Rev3D

One-page site for a custom 3D printing studio. Plain HTML, CSS and JavaScript with no build step.
Live at https://rev316316.github.io/3DPrintingWebsite/

- **Preview:** run `npx serve -l 3000 .` and open http://localhost:3000.
- **After changing `style.css` or `script.js`:** raise the `?v=` number in the HTML so browsers fetch the new file.
- **Contact form:** goes to Formspree. Manage spam settings and submissions there.
- **Security policy:** the `Content-Security-Policy` tag in each HTML file blocks outside scripts, styles, fonts and images. Add a service's address there before using it.
- **If the site moves to a new domain:** update the addresses in `index.html`, `privacy.html` and `sitemap.xml`.
