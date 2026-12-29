# Joshua Church — Personal Portfolio

A responsive, dependency-free portfolio using HTML, CSS, and a tiny JavaScript footer enhancement. It works without JavaScript and can be hosted directly on GitHub Pages. Assets use relative paths, so both a root domain and a repository subpath work.

## Updating the site

Edit the portfolio content in `index.html` and the styling in `styles.css`. Dark mode is the default. Both pages use `theme.js` to remember the chosen theme. The homepage script draws the wireframe terrain and updates the footer year.

Share the published site's `/download/` path for PKMS Automation. It opens a standalone page linking to the shared Google Drive folder. Replace the ZIP in the same folder to update the program. If you move folders, update the button in `download/index.html`. The page is unlisted but public. Google Drive controls access to the files.

## Preview locally

From this folder, run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000. Stop the server with Ctrl+C. You can also open `index.html` directly.

## Publish with GitHub Pages

1. Create a GitHub repository. For an account-level site, name it `YOUR_USERNAME.github.io`; any other repository name gives you a project site.
2. Upload the website files to the repository's `main` branch. Include `index.html`, `styles.css`, `theme.js`, `script.js`, `favicon.svg`, and `.nojekyll` at the repository root. Include the entire `download/` folder.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**. Select **main** and **/ (root)**, then save.
5. GitHub will display the published URL when deployment completes. Future pushes to `main` update the site.

For Git users, after creating an empty repository:

```sh
git init -b main
git add download/index.html index.html styles.css theme.js script.js favicon.svg .nojekyll README.md .gitignore
git commit -m "Create responsive personal portfolio"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

GitHub Free supports Pages for public repositories; private repository availability depends on the plan. Do not add a `CNAME` until you own and configure a custom domain. The project folder name alone does not configure a domain.

Official documentation: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

