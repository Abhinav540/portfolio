## Abhinav P – Developer Portfolio

A modern, responsive portfolio website showcasing my work as a **Software Engineer / Full Stack Developer / AI Enthusiast**.  
Built with **React + Vite + Tailwind CSS**, custom smooth scrolling, and subtle animations.

### Features
- **Single-page layout** with smooth snap scrolling between sections (`Home`, `About`, `Projects`, `Contact`).
- **Custom router & scroll spy**: navbar highlights the section currently in view.
- **Responsive design**:
  - Optimized for mobile, tablet, and desktop.
  - 3D cubes animation shown only on larger screens.
- **Animated hero section** with typing and shuffle text effects.
- **Skills grid** showing technologies (HTML, CSS, JS, React, Tailwind, Python, Django, SQL, etc.).
- **Downloadable resume** (`AbhinavResume.pdf`) accessible from multiple sections.
- **Social links** (LinkedIn, GitHub, Instagram) and contact section.

### Tech Stack
- **Frontend**: React (Vite)
- **Styling**: Tailwind CSS
- **Icons & UI**: `lucide-react`
- **Build Tooling**: Vite + ESLint (if configured)

### Getting Started (Local Development)

```bash
# clone the repository
git clone https://github.com/<Abhinav540>/portfolio.git
cd portfolio

# install dependencies
npm install

# start dev server
npm run dev
```

Then open the URL shown in the terminal (usually `http://localhost:5173`).

### Building for Production

```bash
npm run build
```

This creates an optimized build in the `dist` folder.

To preview the production build locally:

```bash
npm run preview
```

### Resume File

- The resume is served from the `public` folder as:  
  `public/AbhinavResume.pdf`
- All **Download Resume** buttons use:
  - `href: /AbhinavResume.pdf`
  - `download: AbhinavResume.pdf`

To update the resume:
1. Replace `public/AbhinavResume.pdf` with the new PDF (same file name), **or**
2. Change the file name and update the corresponding `href`/`download` values in:
   - `src/components/Navbar.jsx`
   - `src/components/Home.jsx`
   - `src/components/About.jsx`

### Deploying to Vercel

1. Push this project to a GitHub repository.
2. Go to [Vercel](https://vercel.com) and **Import Project** from GitHub.
3. Settings:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**.

After deployment:
- Test on mobile and desktop.
- Verify that **scrolling**, **navigation**, and **Download Resume** all work correctly.

### Project Structure (simplified)

```text
portfolio/
  public/
    AbhinavResume.pdf
    vite.svg
  src/
    App.jsx
    router.jsx
    components/
      Navbar.jsx
      Home.jsx
      About.jsx
      Projects.jsx
      Contact.jsx
      Footer.jsx
      Cubes.jsx
      Shuffletext.jsx
      Texttype.jsx
```

### License

This portfolio is personal to **Abhinav P**.  
You may reference the structure/ideas, but please do not copy exact content (text, resume, or branding) without permission.
