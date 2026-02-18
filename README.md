# Ema Ivanusa Heydenreich — Photography Website

A static photography portfolio built with [Eleventy (11ty)](https://www.11ty.dev/) and [Nunjucks](https://mozilla.github.io/nunjucks/) templates. Images are hosted on [Cloudinary](https://cloudinary.com/).

---

## Quick start

```bash
npm install
npm run dev      # local dev server with live reload at http://localhost:8080
npm run build    # generate production files into dist/
```

---

## Project structure

```
src/
├── _data/
│   ├── site.json          # site name, tagline, navigation tree, Cloudinary base URL
│   └── galleries.json     # every gallery's images (the main file you'll edit)
├── _includes/
│   ├── nav.njk            # shared sidebar navigation (auto-generated from site.json)
│   ├── gallery.njk        # layout: photo grid with Fancybox lightbox
│   ├── listing.njk        # layout: category overview with cover thumbnails
│   ├── simple.njk         # layout: text pages (about, contact)
│   └── title.njk          # layout: full-screen hero homepage
├── css/
│   └── style.css
├── js/
│   └── main.js
├── index.njk              # homepage
├── about.njk              # about page (edit content directly here)
├── contact.njk            # contact page (edit content directly here)
├── wildlife.njk           # listing page  ← 3 lines of front matter
├── plants.njk             # listing page
├── nature.njk             # listing page
├── birds.njk              # gallery page  ← 3 lines of front matter
├── reptiles.njk
├── mammals.njk
├── fern.njk
├── flowers.njk
├── plants-misc.njk
├── landscapes.njk
└── detail.njk
```

After running `npm run build`, the fully rendered HTML is written to `dist/`.

---

## How Cloudinary images work

Images are **not** stored in this repository. They are hosted on Cloudinary and referenced by URL.

### 1. Set your Cloudinary cloud name

Open `src/_data/site.json` and replace `PLACEHOLDER` with your actual Cloudinary cloud name:

```json
"cloudinaryBase": "https://res.cloudinary.com/YOUR_CLOUD_NAME/image/upload/v1/ema-photography"
```

Every image URL on the site is constructed as:

```
{cloudinaryBase}/{image src}
```

### 2. Upload images to Cloudinary

In your Cloudinary Media Library, create a folder structure that mirrors the `src` paths used in `galleries.json`. For example:

```
ema-photography/
├── hero-bg.jpg                          ← homepage background
├── wildlife/
│   ├── birds/
│   │   ├── birds-cover.jpg              ← listing page thumbnail
│   │   ├── bird-1.jpg                   ← gallery image
│   │   ├── bird-2.jpg
│   │   └── ...
│   ├── reptiles/
│   │   ├── reptiles-cover.jpg
│   │   └── ...
│   └── mammals/
│       └── ...
├── plants/
│   ├── fern/
│   │   └── ...
│   ├── flowers/
│   │   └── ...
│   └── misc/
│       └── ...
└── nature/
    ├── landscapes/
    │   └── ...
    └── detail/
        └── ...
```

The folder path you choose in Cloudinary becomes the `src` value in `galleries.json`. For example, if you upload a photo to `ema-photography/wildlife/birds/kingfisher.jpg`, the corresponding entry would be:

```json
{ "src": "wildlife/birds/kingfisher.jpg", "alt": "Kingfisher", "caption": "Kingfisher in flight" }
```

The build will combine `cloudinaryBase` + `src` to produce the full URL:

```
https://res.cloudinary.com/YOUR_CLOUD_NAME/image/upload/v1/ema-photography/wildlife/birds/kingfisher.jpg
```

### 3. Cloudinary transformations (optional)

You can add Cloudinary transformation parameters directly in the `src` path. For example, to serve a 800px-wide optimised thumbnail:

```json
"cover": "c_fill,w_800,f_auto,q_auto/wildlife/birds/birds-cover.jpg"
```

This produces:

```
https://res.cloudinary.com/YOUR_CLOUD_NAME/image/upload/v1/ema-photography/c_fill,w_800,f_auto,q_auto/wildlife/birds/birds-cover.jpg
```

---

## How to modify the site

### Add a new photo to an existing gallery

Edit `src/_data/galleries.json`. Find the gallery (e.g. `"birds"`) and append an entry to its `images` array:

```json
{ "src": "wildlife/birds/new-photo.jpg", "alt": "Puffin", "caption": "Atlantic Puffin" }
```

Rebuild or let the dev server hot-reload — done.

### Add a new subcategory (e.g. "Insects" under Wildlife)

Three steps:

1. **`src/_data/site.json`** — add the subcategory to the Wildlife navigation:

   ```json
   { "name": "Insects", "slug": "insects" }
   ```

2. **`src/_data/galleries.json`** — add a new gallery entry:

   ```json
   "insects": {
     "title": "Insects",
     "category": "wildlife",
     "cover": "wildlife/insects/insects-cover.jpg",
     "images": [
       { "src": "wildlife/insects/insect-1.jpg", "alt": "Insects 1", "caption": "Insects — Photo 1" }
     ]
   }
   ```

3. **Create `src/insects.njk`** with just three lines:

   ```
   ---
   layout: gallery.njk
   galleryKey: insects
   ---
   ```

### Add an entirely new top-level category

Same idea — add a `"type": "category"` entry to the `navigation` array in `site.json`, create gallery entries in `galleries.json`, create a listing page (copy any existing one like `wildlife.njk` and change `listingSlug` and `pageTitle`), and create the gallery `.njk` files.

### Change the site name, tagline, or copyright

Edit the corresponding field in `src/_data/site.json`. It propagates to every page automatically.

### Change the Instagram link

Edit `site.instagram` in `src/_data/site.json`. Set it to `""` or remove the field to hide the icon entirely.

### Edit the About or Contact page

Open `src/about.njk` or `src/contact.njk` and edit the HTML content directly below the front matter (`---`).

---

## Hosting on GitHub Pages with GitHub Actions

### 1. Create a GitHub repository

```bash
cd /path/to/website_ema
git init
git add .
git commit -m "Initial commit"
git remote add origin git@github.com:YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

### 2. Add the GitHub Actions workflow

Create the file `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm

      - run: npm ci
      - run: npm run build

      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

### 3. Enable GitHub Pages

1. Go to your repository on GitHub.
2. Navigate to **Settings > Pages**.
3. Under **Source**, select **GitHub Actions**.

Every push to `main` will now automatically build the site and deploy it. The URL will be `https://YOUR_USERNAME.github.io/YOUR_REPO/`.

### 4. Custom domain (optional)

To use a custom domain (e.g. `www.emaphotography.com`):

1. In **Settings > Pages**, enter your domain under **Custom domain**.
2. Add a `CNAME` DNS record pointing to `YOUR_USERNAME.github.io`.
3. Create a file `src/CNAME` containing your domain (one line, no protocol):
   ```
   www.emaphotography.com
   ```
4. Add it as a passthrough copy in `.eleventy.js`:
   ```js
   eleventyConfig.addPassthroughCopy({ "src/CNAME": "CNAME" });
   ```

---

## Third-party dependencies

| Library | Purpose | Loaded via |
|---|---|---|
| [Eleventy 2.x](https://www.11ty.dev/) | Static site generator | npm (build only) |
| [Fancybox 5](https://fancyapps.com/fancybox/) | Lightbox for gallery images | CDN (runtime) |
| [Google Fonts](https://fonts.google.com/) | Poppins + Work Sans typefaces | CDN (runtime) |
| [Cloudinary](https://cloudinary.com/) | Image hosting & transformation | External URLs |
