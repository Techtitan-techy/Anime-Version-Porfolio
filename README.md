# 🌟 Anime-Inspired Portfolio Website

A stunning, creative portfolio website featuring animated UI elements with anime-inspired design aesthetics. Built with modern web technologies for a memorable user experience.

## ✨ Features

### 🎨 Design

- **Glassmorphism Effects**: Modern frosted glass design elements
- **Gradient Animations**: Beautiful color transitions throughout
- **Custom Cursor**: Interactive custom cursor with follower effect
- **Particle Background**: Dynamic particle.js animation
- **Smooth Animations**: Powered by Anime.js for fluid motion

### 🚀 Sections

1. **Hero Section**: Eye-catching introduction with typing animation
2. **About Section**: Personal information with animated statistics
3. **Skills Section**: Interactive skill cards with progress bars
4. **Projects Section**: Portfolio showcase with hover effects
5. **Contact Section**: Functional contact form with validation

### 🎯 Interactive Features

- Responsive navigation with smooth scrolling
- Animated page loader
- Scroll-triggered animations
- Hover effects on all interactive elements
- 3D tilt effect on project cards
- Ripple button effects
- Scroll-to-top button
- Mobile-friendly hamburger menu
- Easter egg (Konami code!)

## 🛠️ Technologies Used

- **HTML5**: Semantic markup structure
- **CSS3**: Advanced styling with animations
  - CSS Grid & Flexbox for layouts
  - CSS Variables for theming
  - Custom animations and keyframes
  - Glassmorphism effects
- **JavaScript (ES6+)**: Modern vanilla JavaScript
  - DOM manipulation
  - Event handling
  - Intersection Observer API
  - Custom cursor logic
- **Libraries**:
  - [Anime.js](https://animejs.com/) - Animation library
  - [Particles.js](https://vincentgarreau.com/particles.js/) - Particle effects
  - [Font Awesome](https://fontawesome.com/) - Icons
  - [Google Fonts](https://fonts.google.com/) - Typography (Poppins & Orbitron)

## 📁 File Structure

```
portfolio-website/
│
├── index.html          # Main HTML structure
├── styles.css          # Complete styling and animations
├── script.js           # JavaScript functionality
└── README.md           # Documentation
```

## 🚀 Getting Started

### Quick Start

1. Clone or download the repository
2. Open `index.html` in your web browser
3. That's it! No build process required.

### Customization

#### 1. Personal Information

Edit `index.html` to update:

- Name and title
- About section content
- Skills and proficiency levels
- Project details
- Contact information
- Social media links

#### 2. Colors and Theme

Modify CSS variables in `styles.css`:

```css
:root {
  --primary-color: #667eea;
  --secondary-color: #764ba2;
  --accent-color: #f093fb;
  /* ... more variables */
}
```

#### 3. Animations

Adjust animation timings in `script.js`:

```javascript
// Example: Typing speed
setTimeout(type, isDeleting ? 50 : 100);
```

## 🎨 Color Palette

- Primary: `#667eea` (Purple Blue)
- Secondary: `#764ba2` (Purple)
- Accent: `#f093fb` (Pink)
- Background: `#0f0f23` (Dark Blue)
- Text: `#ffffff` (White)

## 📱 Responsive Design

The website is fully responsive with breakpoints at:

- Desktop: 1200px+
- Tablet: 768px - 1199px
- Mobile: < 768px

## ⚡ Performance Features

- Lazy loading for images
- Optimized animations with `requestAnimationFrame`
- Intersection Observer for scroll animations
- Minimal external dependencies
- CSS and JS optimization

## 🎮 Easter Eggs

Try the Konami code: `↑ ↑ ↓ ↓ ← → ← → B A`

## 🌐 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Opera

## 📝 Customization Guide

### Adding New Projects

In `index.html`, duplicate a `.project-card` div:

```html
<div class="project-card">
  <div class="project-image">
    <!-- Project thumbnail -->
  </div>
  <div class="project-info">
    <!-- Project details -->
  </div>
</div>
```

### Adding New Skills

Duplicate a `.skill-card` in the skills section:

```html
<div class="skill-card" data-category="frontend">
  <div class="skill-icon">
    <i class="fab fa-icon-name"></i>
  </div>
  <h3 class="skill-name">Skill Name</h3>
  <div class="skill-progress">
    <div class="progress-bar" data-progress="85"></div>
  </div>
  <span class="skill-percentage">85%</span>
</div>
```

### Changing Typing Text

Edit the `texts` array in `script.js`:

```javascript
const texts = [
  "Full Stack Developer",
  "Your Title Here",
  "Another Role",
  "More Titles",
];
```

## 🔧 Advanced Configuration

### Particle.js Settings

Modify particle configuration in `script.js`:

```javascript
particlesJS("particles-js", {
  particles: {
    number: { value: 80 },
    // ... more settings
  },
});
```

### Animation Timing

Adjust Anime.js animations:

```javascript
anime({
  targets: ".element",
  duration: 1000,
  easing: "easeOutExpo",
});
```

## 📊 Features Checklist

- ✅ Responsive design
- ✅ Custom cursor
- ✅ Particle background
- ✅ Smooth animations
- ✅ Typing effect
- ✅ Progress bars
- ✅ Hover effects
- ✅ Form validation
- ✅ Scroll animations
- ✅ Mobile menu
- ✅ SEO friendly
- ✅ Accessibility features

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

## 📄 License

This project is free to use for personal portfolios. Feel free to modify and distribute.

## 👨‍💻 Author

**Your Name**

- Website: [your-website.com]
- GitHub: [@yourusername]
- LinkedIn: [Your LinkedIn]
- Email: your.email@example.com

## 🙏 Acknowledgments

- Anime.js for smooth animations
- Particles.js for particle effects
- Font Awesome for icons
- Google Fonts for typography
- Inspiration from anime art and design

## 💡 Tips

1. **Images**: Replace SVG placeholders with actual project images
2. **Content**: Personalize all text content to reflect your experience
3. **Links**: Update all social media and project links
4. **Contact Form**: Connect form to a backend service (e.g., Formspree, EmailJS)
5. **SEO**: Add meta tags and Open Graph tags for better sharing
6. **Analytics**: Consider adding Google Analytics
7. **Hosting**: Deploy on GitHub Pages, Netlify, or Vercel

## 🐛 Known Issues

None currently. Please report issues if you find any!

## 📈 Future Enhancements

- [ ] Dark/Light theme toggle
- [ ] Blog section
- [ ] Testimonials carousel
- [ ] Filter projects by category
- [ ] Multi-language support
- [ ] Backend integration for contact form
- [ ] CMS integration

## 📞 Support

If you need help customizing this portfolio, feel free to reach out!

---

Made with ❤️ and lots of ☕

**Remember**: This is YOUR portfolio. Make it unique and let your personality shine through! ✨
