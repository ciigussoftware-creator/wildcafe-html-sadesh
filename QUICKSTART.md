# 🚀 QUICK START GUIDE - Wild Café Ella Website

## ⚡ Fast Deployment (5 Minutes)

### Step 1: Upload to GitHub

1. Go to [GitHub.com](https://github.com) and sign in
2. Click the "+" icon (top right) → "New repository"
3. Name it: `wild-cafe-ella`
4. Keep it Public
5. Click "Create repository"

### Step 2: Upload Files

1. On your new repository page, click "uploading an existing file"
2. Drag and drop ALL files from the downloaded ZIP:
   - index.html
   - styles.css
   - script.js
   - menu-data.js
   - README.md
   - CNAME
   - .gitignore

3. Scroll down and click "Commit changes"

### Step 3: Enable GitHub Pages

1. Click "Settings" (top menu)
2. Click "Pages" (left sidebar)
3. Under "Source":
   - Branch: `main`
   - Folder: `/ (root)`
4. Click "Save"
5. Wait 1-2 minutes

✅ **Your site is now live at**: `https://yourusername.github.io/wild-cafe-ella/`

---

## 🌐 Connect Your Custom Domain (wildcafesl.com)

### In GitHub:
1. Settings → Pages → Custom domain
2. Enter: `wildcafesl.com`
3. Click "Save"

### In Your Domain Provider (where you bought wildcafesl.com):

Add these DNS records:

**A Records** (point to GitHub):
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
```

**CNAME Record** (for www):
```
Type: CNAME
Name: www
Value: yourusername.github.io
```

**Replace `yourusername` with your actual GitHub username!**

### Wait for DNS Propagation
- Can take 15 minutes to 48 hours
- Usually works within 1-2 hours
- Check status: https://www.whatsmydns.net/

---

## 🎨 Customize Your Menu

### Edit Menu Items
Open `menu-data.js` and modify:

```javascript
{
    id: 1,
    name: "Your Dish",              // Change dish name
    category: "breakfast",          // breakfast, beverages, mains, desserts
    price: "Rs. 850",              // Change price
    description: "Your description", // Change description
    image: "your-image-url",       // Change image
    tags: ["Tag1", "Tag2"],        // Change tags
    featured: true                 // true/false for featured badge
}
```

### Update Contact Information
Open `index.html` and find the contact section (around line 180):

```html
<p>+94 XX XXX XXXX</p>  <!-- Update phone number -->
<p>info@wildcafesl.com</p>  <!-- Update email -->
```

### Change Colors
Open `styles.css` and modify these variables (line 8):

```css
--primary-color: #00ff88;    /* Main neon green */
--secondary-color: #00d4ff;  /* Cyan blue */
--accent-color: #ff0080;     /* Hot pink */
```

---

## 📸 Add Your Own Images

### Option 1: Use Image URLs
Use free stock photos from:
- [Unsplash](https://unsplash.com)
- [Pexels](https://pexels.com)

Copy image URL and paste in `menu-data.js`

### Option 2: Upload Your Own Photos
1. Create `images` folder in your repository
2. Upload your food photos there
3. Update `menu-data.js`:
   ```javascript
   image: "images/your-photo.jpg"
   ```

**Image Tips:**
- Size: 600x400 pixels (recommended)
- Format: JPG or PNG
- Compress before uploading: [TinyPNG.com](https://tinypng.com)

---

## ✅ Testing Checklist

Before going live, test:

- [ ] All menu categories work
- [ ] Modal opens when clicking menu items
- [ ] Mobile menu (hamburger) works
- [ ] Contact information is correct
- [ ] All images load properly
- [ ] Website works on mobile phone
- [ ] Links work correctly

---

## 🔧 Common Issues & Fixes

### Images Not Loading?
- Check image URLs are correct
- Make sure images are uploaded to repository
- Try using full URLs (https://...)

### Custom Domain Not Working?
- Wait longer (DNS can take up to 48 hours)
- Verify DNS records are correct
- Check CNAME file has your domain

### Menu Items Not Showing?
- Check `menu-data.js` syntax (commas, brackets)
- Open browser console (F12) to see errors

### Mobile Menu Not Working?
- Clear browser cache
- Try different browser
- Check JavaScript is enabled

---

## 📱 View on Mobile

To test on your phone:
1. Get the GitHub Pages URL
2. Open on phone browser
3. Test all features

---

## 🎯 Next Steps

After deployment, consider:

1. **Add More Menu Items** - Expand your menu
2. **Professional Photos** - Take quality food photos
3. **Social Media Links** - Update with real social profiles
4. **Google Analytics** - Track visitor stats
5. **SEO Optimization** - Add meta descriptions
6. **Online Ordering** - Integrate ordering system

---

## 💡 Need Help?

- **GitHub Pages Guide**: https://pages.github.com
- **Markdown Guide**: https://www.markdownguide.org
- **HTML Reference**: https://developer.mozilla.org/en-US/docs/Web/HTML
- **CSS Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS

---

## 📞 Support

For technical questions:
- Open an issue on GitHub
- Check README.md for detailed documentation

---

**Good luck with your Wild Café Ella website! 🌿☕**
