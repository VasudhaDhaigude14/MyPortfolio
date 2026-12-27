# Vasudha Dhaigude | Data Analyst Portfolio

A personal portfolio website for **Vasudha Dhaigude**, an aspiring Data Analyst based in Pune, India. It presents her skills, Power BI and analytics projects, education and certifications in an editorial, scrapbook-inspired design.

> **Live site:** https://my-portfolio-kf6e.vercel.app/

## Sections

1. **Hero**: headline, tagline, illustrated portrait on an ID-badge card, resume download
2. **About Me**: introduction and approach
3. **Technical Skills**: Programming, Data Analysis, Data Visualization, Database, Tools, Core Competencies
4. **Featured Projects**
   - Fraud Transaction Pattern Detection (Power BI, DAX, Power Query)
   - Data Analytics Project (Power BI, Excel, SQL, Python), made of three connected case studies: Customer Behavior, Sales Performance and Website Traffic
   - Employee Productivity Dashboard (Power BI, DAX, Power Query)
5. **Education**
6. **Certifications & Achievements**
7. **Contact**

## Tech Stack

- [React](https://react.dev/) 18
- [Vite](https://vitejs.dev/) 5
- [Tailwind CSS](https://tailwindcss.com/) 3
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide React](https://lucide.dev/)

## Getting Started

**Prerequisite:** [Node.js](https://nodejs.org/) (LTS version).

```bash
# 1. Go into the project folder (the one containing package.json)
cd portfolio

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open the link shown in the terminal (usually `http://localhost:5173`).

### Other commands

| Command           | What it does                          |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Start the local dev server            |
| `npm run build`   | Create a production build in `dist/`  |
| `npm run preview` | Preview the production build locally  |

## Project Structure

```
portfolio/
├── public/
│   ├── vasudha.jpg                     # Hero portrait
│   └── Vasudha_Dhaigude_Resume.docx    # Resume download
├── src/
│   ├── components/
│   │   ├── Nav.jsx                     # Navigation bar and mobile menu
│   │   └── ui.jsx                      # Shared helpers (Reveal, Sparkle, Tape, ChartArt)
│   ├── sections/
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── EduCerts.jsx                # Education + Certifications
│   │   └── Contact.jsx
│   ├── data.js                         # All site content lives here
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css                       # Tailwind + custom styles
├── index.html                          # SEO meta tags and fonts
├── tailwind.config.js
├── vite.config.js
└── vercel.json
```

## Customising the Content

Almost everything is edited in **`src/data.js`**:

- **LinkedIn / GitHub:** fill in `linkedin` and `github` in the `profile` object. They appear in the Contact section once set.
- **Project GitHub buttons:** add each repository URL in the project's `github` field. Until then the button shows a disabled "GitHub · soon" state.
- **Resume:** replace the file in `public/` and update the `resume` path (a PDF is recommended).
- **Photo:** replace `public/vasudha.jpg`.
- **Skills, projects, education, certifications:** edit the arrays in the same file.

Colours and fonts are defined in `tailwind.config.js` and `index.html`.

## Deploying to Vercel

1. Push the project to GitHub.
2. Go to [vercel.com](https://vercel.com), sign in with GitHub, and click **Add New → Project**.
3. Import the repository.
4. If `package.json` is inside a sub-folder (for example `portfolio/`), set **Root Directory** to that folder.
5. Vercel detects **Vite** automatically (build command `npm run build`, output directory `dist`).
6. Click **Deploy**.

Every `git push` to `main` redeploys the site automatically.

## Contact

- **Email:** vasudhadhaigude14@gmail.com
- **Phone:** +91 9373624772
- **Location:** Pune, Maharashtra, India

---

© Vasudha Dhaigude. All rights reserved.
