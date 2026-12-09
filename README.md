# 🚀 Premium Portfolio Website - Vijay Singh

A modern, fully responsive, premium portfolio website designed for Full Stack Developers.

## 📋 Features

✅ **3-Color Chromatic Theme System** - Base Dark + Primary + Secondary accents with a live 3-theme switcher (`Crimson & Gold`, `Cyber Aurora`, `Emerald Pulse`)  
✅ **Glassmorphism & Spotlight Cards** - Cursor-tracking radial glow, 3D tilt cards, and magnetic buttons  
✅ **Dual-Tone Constellation Canvas** - Interactive particle network reacting to pointer movement and active theme  
✅ **Infinite Tech Marquee & Holo-Card** - Floating orbital stack badges, terminal card, and graceful visual fallbacks  
✅ **Filterable Skills Matrix** - Category pills with `IntersectionObserver` animated progress bars  
✅ **Featured Project Showcase** - *Vocal Finance AI* interactive mockup & architecture preview modal  
✅ **Animated Journey Timeline** - Scroll-filling spine for Education + Camerin Innovative Solutions experience  
✅ **Interactive Contact Hub** - One-click copy for email/phone, radar location card, and validated form with toast alerts  
✅ **Fully Responsive & Accessible** - Desktop, tablet, mobile, keyboard navigation, and `prefers-reduced-motion` support

## 📁 Project Structure

```
portfolio/
├── index.html              # Main HTML file
├── css/
│   ├── style.css          # Main stylesheet with animations
│   └── responsive.css     # Responsive design for all devices
├── js/
│   └── script.js          # All JavaScript functionality
├── images/
│   ├── profile.jpg        # Profile picture (replace with yours)
│   └── projects/
│       └── project1.jpg   # Project images
└── assets/
    └── resume.pdf         # Your resume (optional)
```

## 🎨 3-Color Theme Presets

1. **Crimson & Gold** *(Default)*: `#07070A` (Obsidian) + `#FF1E3C` (Electric Crimson) + `#FFB84D` (Solar Gold)
2. **Cyber Aurora**: `#060913` (Midnight) + `#00E5FF` (Electric Cyan) + `#A855F7` (Neon Violet)
3. **Emerald Pulse**: `#050C0A` (Carbon Forest) + `#00F59B` (Neon Emerald) + `#38BDF8` (Sky Cyan)

## 🛠️ How to Use

### 1. Basic Setup
1. Extract the portfolio folder to your desired location
2. Open `index.html` in a web browser to preview
3. No build process needed - it's plain HTML, CSS, and JavaScript!

### 2. Add Your Profile Photo
1. Replace `images/profile.jpg` with your own profile photo
2. The image should be square (e.g., 500x500px) for best results
3. Use JPG, PNG, or WebP format

### 3. Add Your Resume
1. Place your resume PDF in the `assets/` folder
2. Rename it to `resume.pdf` (configured at `./assets/resume.pdf` in `js/script.js`)

## ✏️ Editing Content

All editable sections are marked with `<!-- EDIT HERE -->` comments. Here's what to customize:

### Hero Section
**File**: `index.html` (Lines 80-120)

```html
<!-- EDIT NAME HERE -->
<h1 class="hero-name">VIJAY SINGH</h1>

<!-- EDIT TAGLINE HERE -->
<p class="hero-tagline">Crafting Digital Experiences with Clean Code.</p>

<!-- UPDATE RESUME LINK HERE -->
<a href="path-to-resume.pdf" class="btn btn-secondary">Download Resume</a>

<!-- EDIT SOCIAL LINKS HERE -->
<a href="https://github.com/your-username" target="_blank">GitHub</a>
<a href="https://linkedin.com/in/your-profile" target="_blank">LinkedIn</a>
<a href="mailto:your-email@gmail.com">Email</a>
<a href="tel:+919876543210">Phone</a>
```

### About Section
**File**: `index.html` (Lines 127-185)

```html
<!-- EDIT ABOUT TEXT HERE -->
<p>Your about text here...</p>

<!-- EDIT PERSONAL INFO HERE -->
<p>23</p> <!-- Age -->
<p>Kannur, Kerala, India</p> <!-- Location -->
<p>Master of Computer Applications (MCA)</p> <!-- Qualification -->

<!-- EDIT STATS HERE -->
<span class="counter" data-target="6">0</span>+ <!-- Months -->
<span class="counter" data-target="1">0</span> <!-- Projects -->
```

### Skills Section
**File**: `index.html` (Lines 192-350)

Edit skill names and percentages:
```html
<div class="skill-item">
    <span class="skill-name">Python</span>
    <div class="skill-bar">
        <div class="skill-progress" style="width: 85%"></div>
    </div>
    <span class="skill-percent">85%</span>
</div>
```

### Featured Project
**File**: `index.html` (Lines 357-415)

```html
<!-- EDIT PROJECT HERE -->
<h3 class="project-name">Vocal Finance AI</h3>
<p class="project-description">Your project description...</p>

<!-- REPLACE PROJECT IMAGE HERE -->
<img src="images/projects/project1.jpg" alt="Project Name">

<!-- EDIT TECHNOLOGIES HERE -->
<span class="tech-badge">React</span>
<span class="tech-badge">Python</span>

<!-- EDIT GITHUB LINK HERE -->
<a href="https://github.com/your-repo" target="_blank">View on GitHub</a>
```

### Education Section
**File**: `index.html` (Lines 428-478)

```html
<!-- EDIT EDUCATION HERE -->
<h3>Master of Computer Applications (MCA)</h3>
<p class="timeline-institution">Dr. Janaki Ammal Campus, Kannur University</p>
<p class="timeline-duration">2024 – 2026</p>
<p class="timeline-detail">CGPA: 8.2</p>
```

### Experience Section
**File**: `index.html` (Lines 486-523)

```html
<!-- EDIT EXPERIENCE HERE -->
<h3>Full Stack Developer Trainee</h3>
<p class="exp-company">Camerin Innovative Solutions</p>
<p class="exp-duration">2025 – Present</p>
<p class="exp-description">Your experience description...</p>
```

### Currently Learning Section
**File**: `index.html` (Lines 531-588)

```html
<h3>React Ecosystem</h3>
<p>Your learning description...</p>
```

### Contact Section
**File**: `index.html` (Lines 618-688)

```html
<!-- EDIT CONTACT INFO HERE -->
<a href="mailto:vijaymunderi010@gmail.com">vijaymunderi010@gmail.com</a>
<p>Kannur, Kerala, India</p>
<a href="https://github.com/itsmevj9-glitch">itsmevj9-glitch</a>

<!-- UPDATE PHONE NUMBER HERE -->
<a href="tel:+919876543210">+91 9876543210</a>

<!-- UPDATE LINKEDIN HERE -->
<a href="https://linkedin.com/in/vijay-singh">Vijay Singh</a>
```

### Enable Certifications Section
To enable the hidden certifications section:

1. Open `index.html` (Lines 600-615)
2. Uncomment the `<section class="certifications">` block
3. Add your certificate cards following the template
4. Update the CSS in `style.css` to change `display: none` to `display: block`

## 🎨 Customizing Styles

### Change Color Theme
Open `css/style.css` and modify the CSS variables under `:root` or any `[data-theme="..."]` selector:

```css
:root,
[data-theme="crimson-gold"] {
    --bg-primary: #07070a;
    --accent-primary: #ff1e3c;
    --accent-secondary: #ffb84d;
    --text-primary: #f8f9fc;
}
```

### Modify Animations
Edit animation speeds in `css/style.css`:

```css
.skill-progress {
    animation: progressLoad 1.5s ease-out forwards; /* Change duration */
}

.profile-glow {
    animation: pulse 3s ease-in-out infinite; /* Change duration */
}
```

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 600px to 1024px
- **Mobile**: Below 600px
- **Extra Small**: Below 400px

All responsive styles are in `css/responsive.css`.

## ✨ Adding New Projects

To add more projects to your portfolio:

1. **Add Project Image**: Place your project image in `images/projects/`
2. **Copy Project Card**: In `index.html`, find the featured project section and duplicate the `.project-card` div
3. **Update Content**: Change project name, description, technologies, and GitHub link
4. **Uncomment**: Uncomment the new card when ready

Example:
```html
<div class="project-card scroll-reveal">
    <div class="project-image">
        <img src="images/projects/project2.jpg" alt="Project Name">
    </div>
    <div class="project-content">
        <h3 class="project-name">Your Project Name</h3>
        <p class="project-description">Project description...</p>
        <!-- Add tech stack and buttons -->
    </div>
</div>
```

## 🔗 Adding New Certifications

1. Uncomment the certifications section in `index.html`
2. Add certificate cards:

```html
<div class="certificate-card scroll-reveal">
    <div class="cert-image">
        <img src="images/certificates/cert1.jpg" alt="Certificate Name">
    </div>
    <h3 class="cert-title">Certificate Title</h3>
    <p class="cert-issuer">Issuing Organization</p>
    <p class="cert-date">Date Earned</p>
    <a href="#" class="btn btn-small" target="_blank">View Certificate</a>
</div>
```

## 🌐 Deploying Your Portfolio

### Free Hosting Options

1. **GitHub Pages** (Recommended)
   - Push to a GitHub repository
   - Enable GitHub Pages in Settings
   - Your site will be live at `username.github.io`

2. **Netlify**
   - Connect your GitHub repository
   - Automatic deployments on every push

3. **Vercel**
   - Similar to Netlify
   - Great for performance

4. **Firebase Hosting**
   - Google's hosting platform
   - Free tier available

## 📞 Contact Form Setup

The contact form currently simulates sending messages. To make it fully functional:

1. **Using Formspree**:
   - Go to [formspree.io](https://formspree.io)
   - Create a new form
   - Update the form action in `index.html`

2. **Using Web3Forms**:
   - Go to [web3forms.com](https://web3forms.com)
   - Get your access key
   - Update the form in `index.html`

3. **Using Your Own Backend**:
   - Update the `submitForm()` function in `js/script.js`
   - Point to your backend API

## 🔍 SEO Optimization

Update the meta tags in `index.html` `<head>`:

```html
<title>Your Name - Full Stack Developer Portfolio</title>
<meta name="description" content="Your portfolio description">
<meta name="keywords" content="Developer, React, Python, Portfolio">
```

## 📈 Google Analytics (Optional)

Add this before the closing `</head>` tag:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR-GA-ID"></script>
<script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'YOUR-GA-ID');
</script>
```

## 🎯 Performance Tips

1. **Optimize Images**: Compress images before uploading
2. **Use WebP**: Convert images to WebP format for better compression
3. **Lazy Load**: Images are lazily loaded if data-src is used
4. **Minify CSS/JS**: Consider minifying for production
5. **Reduce Particles**: Lower `particleCount` in `js/script.js` for older devices

## 🐛 Troubleshooting

**Q: Particles animation is slow**  
A: Reduce `particleCount` in `js/script.js` from 50 to 20-30

**Q: Profile image not showing**  
A: Ensure the image path is correct and the file exists in `images/` folder

**Q: Form not submitting**  
A: Contact form is a simulation. See "Contact Form Setup" section above

**Q: Mobile menu not working**  
A: Check browser console for JavaScript errors

## 📚 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 License

This portfolio template is free to use and modify for your personal use.

## 💡 Tips for Success

1. Keep your content concise and professional
2. Update regularly with new projects
3. Use high-quality images and descriptions
4. Test on multiple devices
5. Share your portfolio on LinkedIn and GitHub
6. Customize the color scheme to match your personal brand

## 📝 Checklist Before Deploying

- [ ] Replace profile photo with your picture
- [ ] Update all personal information
- [ ] Add your projects with descriptions
- [ ] Add social media links
- [ ] Update resume link
- [ ] Test on mobile devices
- [ ] Test contact form
- [ ] Check all links work correctly
- [ ] Test on different browsers
- [ ] Set up custom domain (optional)

## 🚀 Next Steps

1. Edit the content using this guide
2. Test locally in your browser
3. Deploy to GitHub Pages or your hosting
4. Share with recruiters and connections
5. Keep updating with new projects!

---

**Made with ❤️ for aspiring developers**

For questions or suggestions, feel free to customize and make it your own!
