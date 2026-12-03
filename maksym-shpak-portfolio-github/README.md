# Maksym Shpak — Personal Portfolio Website

Executive bilingual portfolio (`DE` default / `EN` toggle) designed for **GitHub Pages**, positioning Maksym Shpak at the high-demand intersection of **Finance, Data Analytics & Enterprise Software Systems** in Vienna, Austria.

## Included Files
- `index.html` — Semantic structure & interactive sections
- `styles.css` — Executive Clean design system with Light & Dark themes (Signature Teal `#11706c`)
- `config.js` — **Easy customization file** (update photos, CV PDF path, links, and gallery items in seconds)
- `app.js` — Localization engine, Recruiter Focus filter, XML Pricing Simulator, Treasury Dashboard, and Algorithm Visualizer
- `assets/profile.jpg` — Portrait photo
- `assets/CV_Maksym_Shpak.pdf` — Downloadable CV PDF

## How to Publish on GitHub Pages (2 Minutes)
1. Create a new public repository on GitHub (e.g., `maksymshpak.github.io` or `portfolio`).
2. Upload all files and the `assets/` folder into the root of the repository.
3. Go to **Settings → Pages → Build and deployment → Source: Deploy from a branch**, select `main` and `/ (root)`, and click **Save**.
4. Your site will be live within ~60 seconds.

## How to Update Photos or Your CV Later
Open `config.js`:
- **Change Profile Photo:** Replace `assets/profile.jpg` or update `profilePhoto: "assets/your-new-photo.jpg"`.
- **Add Project / Event Photos:** Drop photos into `assets/` and add an entry to `galleryItems` in `config.js`.
- **Update CV PDF:** Replace `assets/CV_Maksym_Shpak.pdf` with your newest PDF using the same filename.
