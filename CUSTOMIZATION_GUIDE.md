# Customization & Maintenance Guide for Makky's Signatures

## Quick Start - Essential Updates

### 1. Update Your Contact Information (HIGH PRIORITY)

**File**: `index.html`
**Location**: Contact Section (around line 150)

Find these lines and replace with your actual details:

```html
<p>+234 (0) XXX XXX XXXX</p>
<p>info@makkyssignatures.com</p>
```

Replace with:

```html
<p>+234 (0) 123 456 7890</p>
<p>hello@makkyssignatures.com</p>
```

### 2. Add Your Social Media Links (HIGH PRIORITY)

**File**: `index.html`
**Location**: Contact Section (around line 160-165)

Find:

```html
<a href="#" class="social-btn"><i class="fab fa-instagram"></i></a>
<a href="#" class="social-btn"><i class="fab fa-facebook-f"></i></a>
<a href="#" class="social-btn"><i class="fab fa-twitter"></i></a>
<a href="#" class="social-btn"><i class="fab fa-pinterest"></i></a>
```

Replace the `#` with your actual social media URLs:

```html
<a href="https://instagram.com/makkyssignatures" class="social-btn"
  ><i class="fab fa-instagram"></i
></a>
<a href="https://facebook.com/makkyssignatures" class="social-btn"
  ><i class="fab fa-facebook-f"></i
></a>
<a href="https://twitter.com/makkyssignatures" class="social-btn"
  ><i class="fab fa-twitter"></i
></a>
<a href="https://pinterest.com/makkyssignatures" class="social-btn"
  ><i class="fab fa-pinterest"></i
></a>
```

### 3. Add Your Business Location

**File**: `index.html`
**Location**: Contact Section (around line 158)

Find:

```html
<p>Lagos, Nigeria</p>
```

Replace with your actual location:

```html
<p>Ikeja, Lagos, Nigeria</p>
```

---

## Design Customization

### Change Brand Colors

**File**: `styles.css`
**Location**: Lines 10-18 (CSS Variables)

Current colors:

```css
:root {
  --primary-color: #d4af37; /* Gold */
  --dark-bg: #0f0f0f; /* Deep Black */
  --secondary-bg: #1a1a1a; /* Charcoal */
  --tertiary-bg: #2a2a2a; /* Light Black */
  --accent-purple: #6b4c8a; /* Purple */
  --accent-teal: #2d5a5a; /* Teal */
  --text-light: #e0e0e0; /* Text */
  --text-white: #ffffff; /* White */
}
```

To change the primary gold to rose-gold:

```css
--primary-color: #b76e7d;
```

### Change Fonts

**File**: `index.html`
**Location**: Line 7-8 (Font Import)

Current fonts are imported from Google Fonts. To change:

1. Visit [Google Fonts](https://fonts.google.com/)
2. Select your desired fonts
3. Replace the link:

```html
<!-- OLD -->
<link
  href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Poppins:wght@300;400;500;600;700&family=Cormorant+Garamond:wght@400;600;700&display=swap"
  rel="stylesheet"
/>

<!-- NEW (example with different fonts) -->
<link
  href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700;900&family=Lato:wght@300;400;500;600;700&display=swap"
  rel="stylesheet"
/>
```

Then update the font families in CSS:

```css
body {
  font-family: "Lato", sans-serif; /* Changed from Poppins */
}

.hero-title {
  font-family: "Montserrat", serif; /* Changed from Playfair Display */
}
```

---

## Content Updates

### Update About Section

**File**: `index.html`
**Location**: About Section (around line 100-120)

Find and update:

```html
<p>
  At Makky's Signatures, we believe that every fabric tells a story. Our passion
  is transforming textiles into wearable art that celebrates creativity,
  culture, and individuality.
</p>
```

Replace with your own story.

### Add/Edit Collections

**File**: `index.html`
**Location**: Gallery Section (around line 125-155)

Current template:

```html
<div
  class="gallery-item"
  style="background: linear-gradient(135deg, #2d1b40 0%, #1a0f2e 100%);"
>
  <div class="gallery-content">
    <i class="fas fa-crown"></i>
    <h3>Regal Collection</h3>
    <p>Luxurious fabrics with royal aesthetics and premium finishes</p>
  </div>
</div>
```

To add a new collection:

1. Copy the entire gallery-item div
2. Change the icon: `fa-crown` → `fa-heart`, `fa-star`, etc. (see [Font Awesome Icons](https://fontawesome.com/icons))
3. Update the title and description
4. Change the gradient colors if desired

### Add/Edit Services

**File**: `index.html`
**Location**: Services Section (around line 190-220)

Current template:

```html
<div class="service-card">
  <div class="service-icon">
    <i class="fas fa-pencil-ruler"></i>
  </div>
  <h3>Custom Design</h3>
  <p>
    Bring your vision to life with personalized fabric art pieces designed just
    for you.
  </p>
</div>
```

To modify services:

1. Find the service you want to edit
2. Change the icon, title, and description
3. Copy and paste to add new services

---

## Advanced Customization

### Add Images to Gallery

**File**: `index.html`
**Location**: Gallery Section

Current code uses gradient backgrounds. To add images:

```html
<!-- Before (with gradient) -->
<div
  class="gallery-item"
  style="background: linear-gradient(135deg, #2d1b40 0%, #1a0f2e 100%);"
>
  <!-- After (with image) -->
  <div
    class="gallery-item"
    style="background: url('images/regal-collection.jpg') center/cover;"
  ></div>
</div>
```

**Note**: Create an `images` folder in your project and add your photos there.

### Custom CSS Animations

**File**: `styles.css`
**Location**: End of file (Custom Animations)

To create a new animation:

```css
@keyframes myCustomAnimation {
  0% {
    opacity: 0;
    transform: scale(0.5);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

/* Apply to element */
.my-element {
  animation: myCustomAnimation 0.5s ease-out;
}
```

### Add Background Music or Audio

**File**: `index.html`
**Location**: Inside body tag, just before closing `</body>`

```html
<audio autoplay muted loop style="display:none;">
  <source src="background-music.mp3" type="audio/mpeg" />
</audio>
```

---

## Form Customization

### Add More Contact Fields

**File**: `index.html`
**Location**: Contact Form (around line 205)

Current form:

```html
<form class="contact-form" onsubmit="handleFormSubmit(event)">
  <input type="text" placeholder="Your Name" required />
  <input type="email" placeholder="Your Email" required />
  <input type="text" placeholder="Subject" required />
  <textarea placeholder="Your Message" rows="5" required></textarea>
  <button type="submit" class="btn btn-primary">Send Message</button>
</form>
```

To add phone number field:

```html
<input type="tel" placeholder="Your Phone Number" required />
```

### Change Form Action

To send emails to your address instead of just showing a message, you can integrate:

- **EmailJS** (free JavaScript email service)
- **Formspree** (simple form backend)
- **Netlify Forms** (if hosting on Netlify)

---

## Performance Optimization

### Optimize Images (Important!)

Before uploading images:

1. Reduce file size using [TinyPNG](https://tinypng.com/)
2. Use modern format (WebP instead of JPG)
3. Lazy load images with:

```html
<img src="image.jpg" loading="lazy" alt="Description" />
```

### Minify CSS (Optional)

For production, use [CSS Minifier](https://www.minifycode.com/css-minifier/) to reduce file size.

---

## SEO Optimization

### Update Meta Tags

**File**: `index.html`
**Location**: Head section (around line 5)

```html
<meta
  name="description"
  content="Makky's Signatures - Premium fabric art creations from Nigeria. Unique handcrafted designs celebrating creativity and culture."
/>
<meta
  name="keywords"
  content="fabric art, Nigerian fashion, custom designs, fabric creations"
/>
<meta name="author" content="Makky's Signatures" />
<meta property="og:title" content="Makky's Signatures - Fabric Art" />
<meta
  property="og:description"
  content="Discover unique fabric art creations from Nigeria"
/>
<meta property="og:image" content="logo-image.jpg" />
```

### Add Page Title

Currently: `Makky's Signatures - Fabric Art Creations | Nigeria`

This is already good! Keep it descriptive and under 60 characters for best results.

---

## Mobile App Like Features

### Add to Home Screen

**File**: `index.html`
**Location**: Inside `<head>` tag

Add this for PWA (Progressive Web App):

```html
<meta name="theme-color" content="#D4AF37" />
<meta name="apple-mobile-web-app-capable" content="yes" />
<meta
  name="apple-mobile-web-app-status-bar-style"
  content="black-translucent"
/>
```

---

## Deployment Guide

### Using Netlify (Recommended - FREE)

1. Create a folder: `Makky's Signature`
2. Add `index.html`, `styles.css`, `script.js`
3. Go to [Netlify](https://www.netlify.com/)
4. Sign up for free
5. Drag and drop your folder
6. Get your instant live website!

### Using GitHub Pages (FREE)

1. Create a GitHub account
2. Create a repository named `makkyssignatures`
3. Upload your files
4. Go to Settings → Pages
5. Select main branch
6. Your site will be live!

---

## Maintenance Checklist

- [ ] Update contact information with real details
- [ ] Add social media links
- [ ] Update about section with personal story
- [ ] Add real images to collections
- [ ] Customize service descriptions
- [ ] Test on mobile devices
- [ ] Check all links work
- [ ] Test contact form
- [ ] Customize colors if desired
- [ ] Set up analytics (Google Analytics)
- [ ] Deploy to live server
- [ ] Share on social media
- [ ] Collect customer testimonials

---

## Troubleshooting

### Website not loading properly?

1. Check if all files (`index.html`, `styles.css`, `script.js`) are in the same folder
2. Clear browser cache (Ctrl+Shift+Delete)
3. Try a different browser
4. Check browser console for errors (F12)

### Styles not working?

1. Make sure `styles.css` is in the same folder as `index.html`
2. Check the link in HTML: `<link rel="stylesheet" href="styles.css">`
3. Hard refresh page: Ctrl+F5 (Windows) or Cmd+Shift+R (Mac)

### Mobile menu not working?

1. Make sure `script.js` is loading
2. Check browser console for errors
3. Try in a different browser

---

## Get Help

### Resources:

- [MDN Web Docs](https://developer.mozilla.org/) - HTML/CSS/JavaScript help
- [Font Awesome Icons](https://fontawesome.com/icons) - Icon library
- [Google Fonts](https://fonts.google.com/) - Font options
- [CSS Tricks](https://css-tricks.com/) - Advanced CSS help
- [Stack Overflow](https://stackoverflow.com/) - General coding help

---

## Keep Your Website Fresh

**Monthly Tasks:**

- Update collections with new designs
- Share customer testimonials
- Post on social media
- Monitor contact messages

**Quarterly Tasks:**

- Review analytics
- Update pricing if needed
- Add new services
- Refresh banner images

**Annually:**

- Check all links still work
- Update about section
- Refresh overall design elements
- Plan marketing campaigns

---

## Next Level - Advanced Features

Want to add more? Consider:

- **E-commerce**: Add Shopify or WooCommerce to sell online
- **Blog**: Share fabric art tips and business updates
- **Portfolio**: Add before/after gallery of projects
- **Testimonials**: Showcase happy customer reviews
- **Newsletter**: Capture emails for marketing
- **Appointment System**: Let customers book custom design sessions

---

**Remember**: Your website is a living document. Keep it updated, fresh, and authentic to your brand!

✨ **Crafting Beauty with Every Thread** ✨
