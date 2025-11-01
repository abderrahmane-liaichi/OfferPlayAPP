# AppStore Website

A modern, responsive app store website built with pure HTML, CSS, and vanilla JavaScript.

## Features

- **Homepage** - Display latest apps and games with search functionality
- **Apps & Games Pages** - Filtered views for applications and games
- **Individual App Pages** - Detailed information for each app/game including screenshots, version, release date
- **Blog Section** - Latest news and updates about apps
- **Light/Dark Mode** - Toggle between themes with persistent preference
- **Responsive Design** - Optimized for mobile and desktop
- **Real-time Search** - Filter apps and games instantly as you type
- **Modern UI** - Card-based design with smooth animations and hover effects

## Tech Stack

- HTML5
- CSS3 (with CSS Variables for theming)
- Vanilla JavaScript (ES6+)
- No frameworks or libraries required

## Project Structure

```
├── index.html          # Homepage
├── apps.html           # Apps listing page
├── games.html          # Games listing page
├── blog.html           # Blog/news page
├── app-detail.html     # Individual app detail page
├── styles.css          # All CSS styling
├── app.js              # JavaScript functionality
└── images/             # App icons, screenshots, and blog images
    ├── app1.jpg - app4.jpg
    ├── game1.jpg - game4.jpg
    ├── blog1.jpg - blog3.jpg
    └── screenshot1.jpg - screenshot3.jpg
```

## Features Implementation

### Search Functionality
- Real-time filtering as you type
- Works on homepage, apps page, and games page
- Searches through app names, descriptions, and categories

### Theme Toggle
- Light and dark mode support
- Preference saved in localStorage
- Smooth transitions between themes
- CSS variables for easy customization

### App Data
The website includes 8 sample apps and games:
- **Apps**: PhotoEdit Pro, TaskMaster, MusicStream Plus, FitTracker
- **Games**: Epic Quest, Racing Thunder, Puzzle Master, Space Wars

### Blog Posts
3 sample blog posts about:
- Top 10 Must-Have Apps for 2025
- The Future of Mobile Gaming
- New Updates: PhotoEdit Pro 3.2 Released

## Deployment on Vercel

### Option 1: Deploy via Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts to complete deployment

### Option 2: Deploy via Vercel Dashboard

1. Go to [vercel.com](https://vercel.com)
2. Sign in or create an account
3. Click "Add New Project"
4. Import your Git repository or upload the project folder
5. Click "Deploy"

Your website will be live at a Vercel URL (e.g., `your-project.vercel.app`)

### Option 3: Deploy via Git Integration

1. Push your code to GitHub, GitLab, or Bitbucket
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click "Import Project"
4. Select your repository
5. Vercel will automatically detect it's a static site
6. Click "Deploy"

## Configuration

No build configuration is required as this is a static website. All files are served directly.

## Customization

### Adding New Apps/Games

Edit `app.js` and add new entries to the `appsData` array:

```javascript
{
    id: 9,
    name: "Your App Name",
    category: "app", // or "game"
    type: "Category Type",
    description: "Short description",
    fullDescription: "Full description for detail page",
    version: "1.0.0",
    releaseDate: "Date",
    icon: "images/your-icon.jpg",
    screenshots: ["images/screenshot1.jpg", ...]
}
```

### Changing Colors

Edit CSS variables in `styles.css`:

```css
:root {
    --accent-primary: #007bff; /* Main accent color */
    --accent-hover: #0056b3;   /* Hover state */
    /* ... other variables */
}
```

### Adding Blog Posts

Edit `app.js` and add new entries to the `blogPosts` array:

```javascript
{
    id: 4,
    title: "Your Blog Title",
    date: "Date",
    excerpt: "Brief excerpt",
    image: "images/blog4.jpg"
}
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This project is open source and available for modification and distribution.

## Local Development

To run locally, simply open `index.html` in a web browser or use a local server:

```bash
# Using Python
python -m http.server 5000

# Using Node.js http-server
npx http-server -p 5000
```

Then visit `http://localhost:5000` in your browser.
