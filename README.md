# AUREON | Engineering Solutions

Website for **AUREON Engineering Solutions**, a student-led engineering initiative bootstrapped at UKF College of Engineering, Parippally, Kerala, India.

Plain HTML, CSS and JavaScript. No build step and no dependencies, so it runs on any static host.

## Structure

```
index.html        Home (hero)
about.html        About + Why AUREON
services.html     Services
projects.html     Projects
process.html      Process
contact.html      Contact form
assets/
  css/style.css
  js/script.js      Shared: navigation, starfield, reveal animations, contact form
  js/projects.js    Project card data (edit this to add or change projects)
  images/logo.webp
  images/projects/  Project photos
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

then visit http://localhost:8000

## Configure contact details

Open `assets/js/script.js` and edit the `CONFIG` block at the top:

```js
const CONFIG={formEndpoint:"",whatsappLink:"https://walink.me/tgbbf7",email:"",phone:""};
```

- `formEndpoint`: a form service URL that accepts a JSON POST, for example a Formspree endpoint (`https://formspree.io/f/xxxxxxx`). While empty, the form shows a message instead of pretending to submit.
- `whatsappLink`: the link the WhatsApp button opens (currently https://walink.me/tgbbf7, so no phone number appears on the site).
- `email`, `phone`: optional extra details shown in the contact section. The email aureonengineering@zohomail.in is already written into the contact page and footer.

## Add or edit projects

Edit `assets/js/projects.js`. Each entry is `[category, title, description, technology, imagePath]`. Put photos in `assets/images/projects/` (WebP, about 800px wide is plenty).

## Deploy with GitHub Pages

1. Create a new repository on GitHub and push this folder:
   ```
   git init
   git add .
   git commit -m "Initial AUREON website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo>.git
   git push -u origin main
   ```
2. In the repository go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
4. After a minute the site is live at `https://<your-username>.github.io/<repo>/`.

## Before going public: check the project content

- Project names, descriptions and technology lines are drafts written from the photos. Correct them to match the real projects.
- Make sure every photo is your own work, or that you have permission to use it. The "Thermal Egg Detector" card uses an image credited to Blues Wireless, and some other photos came from the web. Replace them with your own builds or get permission.

## Brand

Black `#030407`, white, champagne gold `#D6AE54`. Font: Sora (Google Fonts). Instagram: [@aureonengineering](https://instagram.com/aureonengineering) · LinkedIn: [AUREON Engineering Solutions](https://www.linkedin.com/company/aureon-engineering-solutions/)

&copy; 2026 AUREON Engineering Solutions. All rights reserved.

## Partner product photos

Product cards on `rc-aircraft-kits.html` look for photos in `assets/images/partners/tanish/<name>.webp` (for example `tr-pusher-trainer-plane.webp`). Until a file is added, the card shows a clean category panel instead. **Only add partner photos once Tanish RC or AEROV has given written permission.** Partner logos should also be added only with permission.
