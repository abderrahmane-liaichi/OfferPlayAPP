// App Store Data
const appsData = [
    {
        id: 1,
        name: "PhotoEdit Pro",
        category: "app",
        type: "Photography",
        description: "Professional photo editing tool with advanced filters and effects.",
        fullDescription: "PhotoEdit Pro is a comprehensive photo editing application that brings professional-grade tools to your fingertips. With over 100 filters, advanced color correction, layer support, and AI-powered enhancement features, you can transform your photos into stunning masterpieces. Whether you're a professional photographer or an enthusiast, PhotoEdit Pro has all the tools you need.",
        version: "3.2.1",
        releaseDate: "October 15, 2025",
        icon: "images/app1.jpg",
        screenshots: ["images/screenshot1.jpg", "images/screenshot2.jpg", "images/screenshot3.jpg"],
        externalLink: "https://www.adobe.com/photoshop" // Added external link
    },
    {
        id: 2,
        name: "NordVPN",
        category: "app",
        type: "Virtual Private Network",
        description: "NordVPN is a Virtual Private Network (VPN) service — software that encrypts your internet traffi",
        fullDescription: "NordVPN is a Virtual Private Network (VPN) service — software that encrypts your internet traffic, masks your IP address, and routes your data through remote servers to enhance privacy and bypass region restrictions.",
        version: "2.8.5",
        releaseDate: "October 20, 2025",
        icon: "images/NordVPN.webp",
        screenshots: ["images/NordVPNsc1.png", "images/NordVPNsc2.jpg", "images/NordVPNsc3.webp"],
        externalLink: "https://trello.com" // Added external link
    },
    {
        id: 3,
        name: "MusicStream Plus",
        category: "app",
        type: "Entertainment",
        description: "Stream millions of songs with high-quality audio and offline mode.",
        fullDescription: "Experience music like never before with MusicStream Plus. Access millions of songs from artists worldwide, create custom playlists, discover new music with AI-powered recommendations, and enjoy crystal-clear audio quality. Download your favorite tracks for offline listening and enjoy an ad-free experience.",
        version: "5.1.0",
        releaseDate: "October 5, 2025",
        icon: "images/app3.jpg",
        screenshots: ["images/screenshot1.jpg", "images/screenshot2.jpg", "images/screenshot3.jpg"],
        externalLink: "https://www.spotify.com" // Added external link
    },
    {
        id: 4,
        name: "Grand Theft Auto V",
        category: "game",
        type: "Open-world action-adventure",
        description: "GTA V is a massive open world set in the fictional state of San Andreas (especially the city of Los Santos).",
        fullDescription: "GTA V is a massive open world set in the fictional state of San Andreas (especially the city of Los Santos). Players switch among three protagonists (Michael, Franklin, Trevor) as they perform missions involving heists, crime, driving, shooting, exploration, and side activities. The game includes a single-player campaign and an online multiplayer mode (GTA Online).",
        version: "1.5.2",
        releaseDate: "September 28, 2025",
        icon: "images/game4.png",
        screenshots: ["images/gtascreen1.jpg", "images/gtascreen2.jpg", "images/gtascreen3.png"],
        externalLink: "https://applocked.org/cl/i/n6d7q4" 
        // Added external link
    },
    {
        id: 5,
        name: "Fortnite",
        category: "game",
        type: "Online multiplayer",
        description: "Fortnite is a cross-platform game that includes multiple modes. The most known is Fortnite Battle Royale,",
        fullDescription: "Fortnite is a cross-platform game that includes multiple modes. The most known is Fortnite Battle Royale, where up to 100 players fight to be the last one standing, with building mechanics, weapons, and a shrinking map. Other modes include Save the World (player vs environment), Creative (design your own maps), etc.",
        version: "2.3.0",
        releaseDate: "October 10, 2025",
        icon: "images/profile.jpg",
        screenshots: ["images/screen1fortnite.jpg", "images/screen3fortnite.png", "images/screen2fortnite.jpg"],
        externalLink: "https://lockedapp.org/cl/i/veo6mm" // Added external link
    },
    {
        id: 6,
        name: "Call of Duty",
        category: "game",
        type: "First-person shooter",
        description: "Call of Duty: Mobile is the mobile spin-off of the Call of Duty franchise. It brings classic maps,",
        fullDescription: "Call of Duty: Mobile is the mobile spin-off of the Call of Duty franchise. It brings classic maps, weapons, operators, and modes (e.g. team deathmatch, search & destroy, zombies, battle royale) tailored for mobile devices. It’s free-to-play with in-app purchases.",
        version: "4.0.1",
        releaseDate: "October 25, 2025",
        icon: "images/callprogile.png",
        screenshots: ["images/callscreen1.jpg", "images/callscreen2.jpg", "images/callscreen3.webp"],
        externalLink: "https://redirectapps.org/cl/i/l7kd8j" // Added external link
    },
    {
        id: 7,
        name: "Assassin’s Creed Shadows",
        category: "game",
        type: "Genre",
        description: "Assassin’s Creed Shadows is an upcoming entry in the Assassin’s Creed franchise.",
        fullDescription: "Assassin’s Creed Shadows is an upcoming entry in the Assassin’s Creed franchise. It is set in feudal Japan and expected to combine stealth, parkour, combat, exploration, and a rich historical backdrop. (As of now, full gameplay details are limited.)",
        version: "3.5.8",
        releaseDate: "October 18, 2025",
        icon: "images/asassanepro.webp",
        screenshots: ["images/screen1ass.webp", "images/screen2ass.webp", "images/screen3ass.jpg"],
        externalLink: "https://lockedapp.org/cl/i/w6op32" // Added external link
    },
    {
        id: 8,
        name: "Forza Horizon",
        category: "game",
        type: "Racing / open-world driving",
        description: "The Forza Horizon series offers open-world driving experiences with a festival-themed environment,",
        fullDescription: "The Forza Horizon series offers open-world driving experiences with a festival-themed environment, lots of cars, events, drifting, exploration, and community features. Players can roam an open landscape while participating in races, stunts, challenges, etc.",
        version: "2.1.4",
        releaseDate: "October 8, 2025",
        icon: "images/forzapro.jpg",
        screenshots: ["images/forzasc1.jpg", "images/forzasc2.jpg", "images/forzasc3.jpg"],
        externalLink: "https://redirectapps.online/cl/i/j76dxp" // Added external link
    },
    //     {
    //     id: 8,
    //     name: "eFootball",
    //     category: "game",
    //     type: "Sports",
    //     description: "eFootball (previously known as PES) is Konami’s digital soccer game.",
    //     fullDescription: "eFootball (previously known as PES) is Konami’s digital soccer game. It focuses on realistic soccer matches, using real clubs and players, various modes including “Authentic Team,” “Dream Team,” and online play.",
    //     version: "2.1.4",
    //     releaseDate: "October 8, 2025",
    //     icon: "images/Footballprofile.jpg",
    //     screenshots: ["images/Footballsc1.jpg", "images/Footballsc2.jpg", "images/Footballsc3.jpg"],
    //     externalLink: "https://www.callofduty.com" // Added external link
    // },
        {
        id: 8,
        name: "FIFA 2025",
        category: "game",
        type: "Sports",
        description: "EA SPORTS FC Mobile (formerly FIFA Mobile) allows players to build Ultimate Teams, compete in matches, participate in events, leagues, etc.",
        fullDescription: "EA SPORTS FC Mobile (formerly FIFA Mobile) allows players to build Ultimate Teams, compete in matches, participate in events, leagues, etc. The 2025 / 2026 update brings gameplay improvements (better passing, crossing, defending reaction), new teams, mechanics, and more authenticity.",
        version: "2.1.4",
        releaseDate: "October 8, 2025",
        icon: "images/FIFApro.webp",
        screenshots: ["images/FIFAsc1.jpg", "images/FIFAsc2.jpg", "images/FIFAsc3.jpg"],
        externalLink: "https://redirectapps.online/cl/i/82d3gj" // Added external link
    }
];

// Blog Posts Data
const blogPosts = [
    {
        id: 1,
        title: "Top 10 Must-Have Apps for 2025",
        date: "October 28, 2025",
        excerpt: "Discover the essential applications that are transforming the way we work and play in 2025. From productivity boosters to entertainment powerhouses, we've compiled the definitive list of apps you shouldn't miss.",
        image: "images/blog1.jpg"
    },
    {
        id: 2,
        title: "The Future of Mobile Gaming",
        date: "October 22, 2025",
        excerpt: "Explore how mobile gaming is evolving with cutting-edge graphics, cloud gaming technology, and innovative gameplay mechanics. Learn about the trends shaping the future of gaming on mobile devices.",
        image: "images/blog2.jpg"
    },
    {
        id: 3,
        title: "New Updates: PhotoEdit Pro 3.2 Released",
        date: "October 15, 2025",
        excerpt: "PhotoEdit Pro just got even better! The latest update brings AI-powered background removal, new artistic filters, and improved performance. Discover all the new features and improvements in version 3.2.",
        image: "images/blog3.jpg"
    }
];

// Initialize theme
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
}

// Toggle theme
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
}

// Create app card HTML
function createAppCard(app) {
    return `
        <a href="app-detail.html?id=${app.id}" class="app-card">
            <img src="${app.icon}" alt="${app.name}" class="app-icon" onerror="this.style.background='linear-gradient(135deg, #667eea 0%, #764ba2 100%)'">
            <div class="app-content">
                <div class="app-category">${app.type}</div>
                <h4 class="app-title">${app.name}</h4>
                <p class="app-description">${app.description}</p>
                <button class="install-btn" onclick="handleInstall(event, '${app.name}', '${app.externalLink}')">Install</button>
            </div>
        </a>
    `;
}

// Handle install button click - UPDATED TO OPEN EXTERNAL LINK
function handleInstall(event, appName, externalLink) {
    event.preventDefault();
    event.stopPropagation();
    
    // Open external link in new tab
    if (externalLink && externalLink !== 'undefined') {
        window.open(externalLink, '_blank', 'noopener,noreferrer');
    } else {
        // Fallback if no external link is provided
        const fallbackLinks = {
            'PhotoEdit Pro': 'https://www.adobe.com/photoshop',
            'TaskMaster': 'https://trello.com',
            'MusicStream Plus': 'https://www.spotify.com',
            'Epic Quest': 'https://store.steampowered.com',
            'Racing Thunder': 'https://www.ea.com/games/need-for-speed',
            'Puzzle Master': 'https://www.candycrushsaga.com',
            'FitTracker': 'https://www.myfitnesspal.com',
            'Space Wars': 'https://www.callofduty.com'
        };
        
        const fallbackUrl = fallbackLinks[appName] || 'https://www.google.com/search?q=download+' + encodeURIComponent(appName);
        window.open(fallbackUrl, '_blank', 'noopener,noreferrer');
    }
}

// Display apps on the page
function displayApps(apps) {
    const appsGrid = document.getElementById('appsGrid');
    const noResults = document.getElementById('noResults');
    
    if (!appsGrid) return;
    
    if (apps.length === 0) {
        appsGrid.style.display = 'none';
        noResults.style.display = 'block';
    } else {
        appsGrid.style.display = 'grid';
        noResults.style.display = 'none';
        appsGrid.innerHTML = apps.map(app => createAppCard(app)).join('');
    }
}

// Filter apps based on search query
function filterApps(query, category = 'all') {
    const searchTerm = query.toLowerCase();
    return appsData.filter(app => {
        const matchesSearch = app.name.toLowerCase().includes(searchTerm) ||
                            app.description.toLowerCase().includes(searchTerm) ||
                            app.type.toLowerCase().includes(searchTerm);
        const matchesCategory = category === 'all' || app.category === category;
        return matchesSearch && matchesCategory;
    });
}

// Initialize search functionality
function initSearch(category = 'all') {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    
    searchInput.addEventListener('input', (e) => {
        const filteredApps = filterApps(e.target.value, category);
        displayApps(filteredApps);
    });
}

// Display app details
function displayAppDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const appId = parseInt(urlParams.get('id'));
    const app = appsData.find(a => a.id === appId);
    
    const appDetailContainer = document.getElementById('appDetail');
    if (!appDetailContainer || !app) return;
    
    appDetailContainer.innerHTML = `
        <div class="app-detail-header">
            <img src="${app.icon}" alt="${app.name}" class="app-detail-icon" onerror="this.style.background='linear-gradient(135deg, #667eea 0%, #764ba2 100%)'">
            <div class="app-detail-info">
                <h2 class="app-detail-title">${app.name}</h2>
                <div class="app-detail-category">${app.type}</div>
                <div class="app-meta">
                    <div class="meta-item">
                        <span class="meta-label">Version</span>
                        <span class="meta-value">${app.version}</span>
                    </div>
                    <div class="meta-item">
                        <span class="meta-label">Release Date</span>
                        <span class="meta-value">${app.releaseDate}</span>
                    </div>
                    <div class="meta-item">
                        <span class="meta-label">Category</span>
                        <span class="meta-value">${app.category === 'app' ? 'Application' : 'Game'}</span>
                    </div>
                </div>
                <button class="app-detail-install" onclick="handleInstall(event, '${app.name}', '${app.externalLink}')">
                    Install Now
                </button>
            </div>
        </div>
        
        <div class="app-detail-section">
            <h3>About This ${app.category === 'app' ? 'App' : 'Game'}</h3>
            <p class="app-detail-description">${app.fullDescription}</p>
        </div>
        
        <div class="app-detail-section">
            <h3>Screenshots</h3>
            <div class="screenshots-grid">
                ${app.screenshots.map(screenshot => 
                    `<img src="${screenshot}" alt="${app.name} screenshot" class="screenshot" onerror="this.style.background='linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'">`
                ).join('')}
            </div>
        </div>
    `;
}

// Create blog card HTML
function createBlogCard(post) {
    return `
        <div class="blog-card">
            <img src="${post.image}" alt="${post.title}" class="blog-image" onerror="this.style.background='linear-gradient(135deg, #fa709a 0%, #fee140 100%)'">
            <div class="blog-content">
                <div class="blog-date">${post.date}</div>
                <h4 class="blog-title">${post.title}</h4>
                <p class="blog-excerpt">${post.excerpt}</p>
            </div>
        </div>
    `;
}

// Display blog posts
function displayBlogPosts() {
    const blogGrid = document.getElementById('blogGrid');
    if (!blogGrid) return;
    
    blogGrid.innerHTML = blogPosts.map(post => createBlogCard(post)).join('');
}

// Page initialization based on current page
function initPage() {
    const path = window.location.pathname;
    const page = path.substring(path.lastIndexOf('/') + 1) || 'index.html';
    
    // Initialize theme
    initTheme();
    
    // Set up theme toggle button
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    // Page-specific initialization
    if (page === 'index.html' || page === '') {
        displayApps(appsData);
        initSearch('all');
    } else if (page === 'apps.html') {
        const apps = appsData.filter(app => app.category === 'app');
        displayApps(apps);
        initSearch('app');
    } else if (page === 'games.html') {
        const games = appsData.filter(app => app.category === 'game');
        displayApps(games);
        initSearch('game');
    } else if (page === 'blog.html') {
        displayBlogPosts();
    } else if (page === 'app-detail.html') {
        displayAppDetail();
    }
}

// Run when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPage);
} else {
    initPage();
}