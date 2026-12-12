# Portfolio site

Plain HTML, CSS and JavaScript. No build step.

## Customize
All content is filled in from your résumé. To update it, edit the HTML pages and the `WORK` list in `script.js`. Replace `resume.pdf` whenever your résumé changes.

## Preview locally
Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Deploy on GitHub Pages
1. On GitHub, create a repository. For a site at `https://<username>.github.io`, name it exactly `<username>.github.io`. Any other name works too, and the site will live at `https://<username>.github.io/<repo>/`.
2. Upload these files to the repository root, or push them:
   ```bash
   git init
   git add .
   git commit -m "Add portfolio site"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```
3. In the repository, open **Settings → Pages**. Under **Build and deployment**, set Source to **Deploy from a branch**, choose `main` and `/ (root)`, then save.
4. Wait a minute or two. The site URL appears at the top of the Pages settings.

Every push to `main` updates the live site.

## Custom domain (optional)
In **Settings → Pages**, enter your domain under Custom domain and add the DNS records GitHub lists.

## Pages
`index.html` (Home), `about.html`, `academic.html`, `resume.html`, `contact.html`. The navigation and footer are added by `script.js`, so edit the `NAV` list there.

- **Academic work:** edit the `WORK` list at the top of `script.js`. Put PDFs in a `papers/` folder and link to them.
- **Résumé:** edit `resume.html` and add `resume.pdf` to the root for the download button.
- **Contact form:** it opens the visitor's email app. For a form that sends directly from the browser, create a free form at formspree.io, set the form's `action` to your Formspree URL with `method="post"`, and remove the contact block in `script.js`.
