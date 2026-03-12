# BetElite - Premium Betting Platform Website

## Tech Stack
- **HTML5** - Semantic markup
- **CSS3** - Custom properties, Flexbox, Grid, animations
- **Vanilla JavaScript** - AJAX (XMLHttpRequest), IntersectionObserver, DOM manipulation
- **Google Fonts** - Inter + Playfair Display
- **Font Awesome 6** - Icons (CDN)

## Project Structure
```
├── index.html          # Main single-page website
├── css/
│   └── style.css       # All styles (responsive, dark theme)
├── js/
│   └── main.js         # Animations, AJAX loading, interactivity
├── data/
│   └── content.json    # Dynamic content loaded via AJAX
├── images/             # Place your images here
└── README.md
```

## Features
- Dark premium theme with gold accents
- AJAX-powered dynamic content loading from JSON
- Scroll-triggered animations (IntersectionObserver)
- Animated number counters
- Testimonial slider with autoplay
- FAQ accordion
- Contact form with validation
- Floating WhatsApp button
- Smooth scrolling navigation
- Responsive mobile menu with overlay
- Back-to-top button
- Hero particle effects
- Infinite scrolling ticker
- Preloader animation

## Hosting on Hostinger

### Option 1: File Manager Upload
1. Log in to your **Hostinger hPanel**
2. Go to **Files → File Manager**
3. Navigate to the `public_html` folder
4. **Delete** any existing default files (like `index.html`)
5. Click **Upload** and select all project files/folders:
   - `index.html`
   - `css/` folder
   - `js/` folder
   - `data/` folder
   - `images/` folder (if any)
6. Your site is now live at your domain!

### Option 2: FTP Upload
1. In hPanel, go to **Files → FTP Accounts**
2. Note your FTP credentials (host, username, password)
3. Use an FTP client like **FileZilla**
4. Connect and upload all files to `public_html/`

### Option 3: Git Deployment
1. Push this project to a GitHub repository
2. In hPanel, go to **Advanced → Git**
3. Connect your repository
4. Deploy to `public_html/`

## Customization
- **Brand Name**: Search and replace "BetElite" in all files
- **Colors**: Edit CSS variables in `css/style.css` under `:root`
- **Content**: Edit `data/content.json` to update all dynamic sections
- **Contact Info**: Update WhatsApp numbers, email, and social links in `index.html`
- **Fonts**: Change Google Fonts import in `index.html` and `--font-body` / `--font-heading` in CSS
