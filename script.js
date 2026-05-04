/**
 * Main application logic for NEXUS website
 * Handles UI interactions, scroll effects, and basic dynamic behaviors.
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- Navbar Scroll Effect ---
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Back to Top Button ---
    const backToTopBtn = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // --- Interactive Filters ---
    const filterBtns = document.querySelectorAll('.filter-btn');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add to clicked
            btn.classList.add('active');

            // In a real app, you would fetch new data or filter DOM elements here
            // For now, we simulate a small visual refresh
            const grid = document.querySelector('.gameplay-grid');
            grid.style.opacity = '0.5';
            setTimeout(() => {
                grid.style.opacity = '1';
            }, 300);
        });
    });

    // --- Fetch News From Static File ---
    const newsGrid = document.getElementById('news-grid');
    if (newsGrid) {
        fetch('news.json')
            .then(res => res.json())
            .then(data => {
                newsGrid.innerHTML = ''; // clear loading text
                data.forEach(item => {
                    const card = `
                        <article class="card news-card">
                            <div class="card-img-wrapper">
                                <img src="${item.image}" alt="${item.category}" class="card-img" loading="lazy">
                                <div class="category">${item.category}</div>
                            </div>
                            <div class="card-content">
                                <div class="meta">${item.time} • By ${item.author}</div>
                                <h3 class="card-title">${item.title}</h3>
                                <p class="card-desc">${item.description}</p>
                            </div>
                        </article>
                    `;
                    newsGrid.innerHTML += card;
                });
            })
            .catch(err => {
                newsGrid.innerHTML = '<p style="color:var(--accent-secondary)">Failed to load news from backend.</p>';
            });
    }

    // --- Roblox Integration ---
    const robloxModal = document.getElementById('roblox-modal');
    const openLoginBtn = document.getElementById('open-login-btn');
    const closeLoginBtn = document.getElementById('roblox-login-close');
    const submitLoginBtn = document.getElementById('roblox-login-submit');
    const usernameInput = document.getElementById('roblox-username-input');
    const passwordInput = document.getElementById('roblox-password-input');
    const errorText = document.getElementById('roblox-error');
    const navUser = document.getElementById('nav-user');

    const checkRobloxLogin = () => {
        const savedStats = localStorage.getItem('robloxStats');
        if (savedStats) {
            try {
                const stats = JSON.parse(savedStats);
                if (navUser) {
                    navUser.innerHTML = `
                        <div style="display:flex; align-items:center; gap:10px; background: rgba(0,0,0,0.5); padding: 5px 15px 5px 5px; border-radius: 50px; border: 1px solid rgba(255,255,255,0.1);">
                            <img src="${stats.avatarUrl}" alt="Avatar" style="width:40px; height:40px; border-radius:50%; border:2px solid var(--accent-primary);">
                            <span style="font-weight:bold; color:white; margin-right: 10px;">${stats.displayName || stats.username}</span>
                            <button id="nav-logout-btn" style="background:#ff0055; border:none; color:white; padding:5px 10px; border-radius:15px; cursor:pointer; font-weight:bold; font-size:0.8rem;">Log Out</button>
                        </div>
                    `;

                    document.getElementById('nav-logout-btn').addEventListener('click', () => {
                        localStorage.removeItem('robloxStats');
                        window.location.reload();
                    });
                }
            } catch (e) { }
        }
    };

    checkRobloxLogin();

    if (openLoginBtn) {
        openLoginBtn.addEventListener('click', () => {
            window.location.href = 'roblox-auth.html';
        });
    }

    // --- Simple Interactive Console Greeting ---
    console.log('%cNEXUS Gaming Core Initialized 🚀', 'color: #00E5FF; font-size: 20px; font-weight: bold;');
});
