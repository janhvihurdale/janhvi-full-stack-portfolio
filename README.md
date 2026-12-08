# Janhvi Hurdale — Full Stack Developer Portfolio

A responsive React + Vite portfolio with a dark purple/lavender glassmorphism theme, scroll reveal animations, mobile navigation, project cards and a contact form.

## Run locally

1. Install Node.js (LTS).
2. Extract this folder.
3. Open a terminal in this folder and run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL shown by Vite (usually http://localhost:5173).

To create a production build:

```bash
npm run build
```

## Personalize before publishing

- **Profile photo:** your uploaded portrait is already installed at `public/profile.jpg`.
- **Email:** set to `janhvi.hurdale@gmail.com` in the contact form. Verify before publishing.
- **Project links:** update the `github` and `live` fields in the `projects` array with your real repository and deployed-demo URLs. Only the Photo Gallery repository currently has a link.
- **Resume:** your uploaded PDF is included at `public/Janhvi-Hurdale-Resume.pdf` and linked from the hero section.
- **Internship details:** review the experience wording and company details before publishing; add the verified company name, dates and responsibilities if you want them shown.
- **Social links:** verify your LinkedIn and GitHub profile URLs.

## Deploy

You can deploy the project to Vercel or Netlify:
- Push the project to GitHub.
- Import the repository in Vercel/Netlify.
- Build command: `npm run build`
- Output directory: `dist`

This site is a frontend portfolio. The contact form opens the visitor's email application using `mailto:`; it does not store or send messages through a backend.
