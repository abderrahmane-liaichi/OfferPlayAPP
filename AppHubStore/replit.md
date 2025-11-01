# AppStore Website Project

## Overview
A fully responsive app store website built with pure HTML, CSS, and vanilla JavaScript. Features a modern UI with light/dark mode toggle, real-time search, individual app detail pages, and a blog section.

## Project Status
**Status:** Complete and ready for deployment on Vercel
**Last Updated:** October 31, 2025

## Architecture

### File Structure
- **HTML Files:** index.html, apps.html, games.html, blog.html, app-detail.html
- **Styling:** styles.css (uses CSS variables for theming)
- **Logic:** app.js (vanilla JavaScript, no frameworks)
- **Assets:** images/ folder containing app icons, game icons, blog images, and screenshots

### Key Features Implemented
1. ✅ Homepage with app/game cards (thumbnails, titles, descriptions, Install buttons)
2. ✅ Real-time search bar with JavaScript filtering
3. ✅ Individual app detail pages (name, description, version, screenshots, release date)
4. ✅ Blog section with 3 sample posts
5. ✅ Light/dark mode toggle with localStorage persistence
6. ✅ Fully responsive design (mobile and desktop)
7. ✅ Navigation bar (Home, Apps, Games, Blog)
8. ✅ Modern card-based UI with smooth CSS animations
9. ✅ Clean, well-commented code
10. ✅ 8 example apps/games with dummy data

### Technology Stack
- **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES6+)
- **No Backend:** Static site only
- **No Database:** Data stored in JavaScript objects
- **Deployment Ready:** Configured for Vercel deployment

## Data Structure

### Apps & Games
8 total items in `appsData` array:
- **Apps (4):** PhotoEdit Pro, TaskMaster, MusicStream Plus, FitTracker
- **Games (4):** Epic Quest, Racing Thunder, Puzzle Master, Space Wars

Each item includes: id, name, category, type, description, fullDescription, version, releaseDate, icon, screenshots

### Blog Posts
3 items in `blogPosts` array with title, date, excerpt, and image

## Key Design Decisions

### Theming System
Uses CSS variables (custom properties) for easy theme switching:
- Light mode: White backgrounds, dark text
- Dark mode: Dark backgrounds, light text
- Theme preference saved in localStorage

### Responsive Design
- Desktop: Multi-column grid layout
- Tablet: 2-column layout
- Mobile: Single column layout
- Breakpoints at 768px and 480px

### Navigation
- Page-specific filtering (apps.html shows only apps, games.html shows only games)
- URL parameters for app detail pages (?id=1)
- Search functionality adapts to current page

## Development Workflow

### Local Development
```bash
python -m http.server 5000
```
Access at http://localhost:5000

### Deployment on Vercel
1. Push to Git repository
2. Import to Vercel
3. Deploy (automatic detection of static site)

No build step required - all files served directly.

## Future Enhancement Ideas
- User ratings and reviews system
- Categories and tags for organization
- Sorting options (by date, popularity, rating)
- Favorites/wishlist with localStorage
- Pagination or infinite scroll
- Backend API integration
- User authentication
- Real install functionality

## Notes
- All images are generated placeholder images
- Install buttons show alert dialogs (demo functionality)
- No actual download/installation occurs
- Blog posts are static content
- Search is client-side only
- All code is production-ready and well-commented

## Maintenance
- To add apps: Edit `appsData` array in app.js
- To add blog posts: Edit `blogPosts` array in app.js
- To change colors: Edit CSS variables in styles.css
- To add pages: Create new HTML file and update navigation in all existing files
