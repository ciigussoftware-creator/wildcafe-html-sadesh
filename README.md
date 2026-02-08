# Wild Café Ella - Official Website

A futuristic, responsive menu website for Wild Café Ella in Sri Lanka.

## 🚀 Features

- **Futuristic UI Design** - Modern, sleek interface with neon accents and smooth animations
- **Fully Responsive** - Works perfectly on all devices (desktop, tablet, mobile)
- **Interactive Menu** - Browse menu items with category filtering
- **Smooth Animations** - Engaging user experience with scroll animations and transitions
- **Fast Loading** - Optimized performance with lazy loading and efficient code
- **GitHub Pages Ready** - Configured for easy deployment

## 📁 Project Structure

```
wild-cafe-ella/
├── index.html          # Main HTML file
├── styles.css          # All CSS styles
├── script.js           # JavaScript functionality
├── menu-data.js        # Menu items data
└── README.md           # This file
```

## 🌐 Deployment to GitHub Pages

### Method 1: Using GitHub Web Interface

1. **Create a new repository** on GitHub named `wild-cafe-ella` (or any name you prefer)

2. **Upload all files**:
   - Click "Add file" → "Upload files"
   - Drag and drop all project files (index.html, styles.css, script.js, menu-data.js)
   - Click "Commit changes"

3. **Enable GitHub Pages**:
   - Go to repository Settings
   - Scroll to "Pages" section (left sidebar)
   - Under "Source", select "main" branch
   - Click "Save"
   - Your site will be live at: `https://yourusername.github.io/wild-cafe-ella/`

### Method 2: Using Git Command Line

```bash
# Initialize git in your project folder
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial commit - Wild Cafe Ella website"

# Add remote repository (replace with your GitHub repo URL)
git remote add origin https://github.com/yourusername/wild-cafe-ella.git

# Push to GitHub
git branch -M main
git push -u origin main
```

Then enable GitHub Pages in repository settings as described above.

## 🔧 Customization Guide

### Update Menu Items

Edit `menu-data.js` to add, remove, or modify menu items:

```javascript
{
    id: 25,
    name: "Your Dish Name",
    category: "breakfast", // breakfast, beverages, mains, desserts
    price: "Rs. 1000",
    description: "Your description here",
    image: "your-image-url",
    tags: ["Tag1", "Tag2"],
    featured: true // optional
}
```

### Change Colors

Edit CSS variables in `styles.css`:

```css
:root {
    --primary-color: #00ff88;    /* Change main accent color */
    --secondary-color: #00d4ff;  /* Change secondary color */
    --accent-color: #ff0080;     /* Change accent color */
}
```

### Update Contact Information

Edit the contact section in `index.html`:

```html
<div class="info-card">
    <div class="info-icon">📞</div>
    <h3>Phone</h3>
    <p>+94 XX XXX XXXX</p> <!-- Update your phone -->
</div>
```

### Add Your Logo

Replace the emoji logo with your actual logo:

```html
<!-- In navbar and footer -->
<span class="logo-icon">🌿</span> <!-- Replace with <img src="your-logo.png"> -->
```

## 🎨 Menu Images

The site uses Unsplash images as placeholders. To use your own images:

1. **Take high-quality photos** of your menu items
2. **Optimize images** (recommended: 600x400px, compressed)
3. **Upload to your repository** in an `images/` folder
4. **Update image paths** in `menu-data.js`:

```javascript
image: "images/your-dish-photo.jpg"
```

## 📱 Testing Responsiveness

Test your site on different devices:
- Desktop: Full menu grid with all features
- Tablet: 2-column menu layout
- Mobile: Single column with hamburger menu

## ⚡ Performance Tips

1. **Optimize Images**: Compress images before uploading (use TinyPNG or similar)
2. **Use WebP Format**: Convert images to WebP for better compression
3. **Lazy Loading**: Already implemented for images
4. **Minify Code**: Use online tools to minify CSS/JS before production

## 🔗 Custom Domain Setup

To use your domain (wildcafesl.com):

1. **In GitHub repository**:
   - Go to Settings → Pages
   - Under "Custom domain", enter: `wildcafesl.com`
   - Click "Save"

2. **In your domain registrar** (where you bought wildcafesl.com):
   - Add these DNS records:
   
   ```
   Type: A
   Name: @
   Value: 185.199.108.153
   
   Type: A
   Name: @
   Value: 185.199.109.153
   
   Type: A
   Name: @
   Value: 185.199.110.153
   
   Type: A
   Name: @
   Value: 185.199.111.153
   
   Type: CNAME
   Name: www
   Value: yourusername.github.io
   ```

3. **Wait for DNS propagation** (can take up to 48 hours, usually faster)

4. **Enable HTTPS** in GitHub Pages settings (recommended)

## 🛠️ Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 License

This project is open source and available for use.

## 💡 Support

For questions or issues:
- Create an issue on GitHub
- Contact: info@wildcafesl.com

## 🎯 Future Enhancements

Potential features to add:
- Online ordering system
- Reservation booking
- Customer reviews
- Photo gallery
- Multi-language support (Sinhala, Tamil, English)
- Blog section
- Newsletter signup
- Instagram feed integration

---

**Developed with ❤️ for Wild Café Ella**

🌐 Visit us at: [wildcafesl.com](https://wildcafesl.com)
📍 Location: Ella, Sri Lanka
