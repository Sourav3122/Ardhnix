console.log("Script loaded successfully");

// ------------------------------------------services section-----------------------------------------------------

const webDevServices = [
    {
        name: "Website Design",
        description: "Creating visually appealing and user-friendly website layouts and interfaces.lorem ipsum dolor sit amet, consectetur adipiscing elit.Lorem ipsum dolor sit amet consectetur adipisicing elit. Explicabo ipsa est ab distinctio eius fugit perferendis odio at dolorum? Voluptate id fugiat atque error non aperiam, ipsa maiores reprehenderit minus! Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatem earum rerum, maxime corrupti soluta qui minus consequatur quaerat, libero itaque numquam dolorum nemo quisquam necessitatibus asperiores ratione consectetur at optio voluptas nam, culpa officia reiciendis veniam. Ea atque rerum pariatur?"
    },
    {
        name: "Frontend Development",
        description: "Building interactive and responsive user interfaces using HTML, CSS, and JavaScript.Lorem ipsum dolor sit amet consectetur adipisicing elit. Explicabo ipsa est ab distinctio eius fugit perferendis odio at dolorum? Voluptate id fugiat atque error non aperiam, ipsa maiores reprehenderit minus! Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatem earum rerum, maxime corrupti soluta qui minus consequatur quaerat, libero itaque numquam dolorum nemo quisquam necessitatibus asperiores ratione consectetur at optio voluptas nam, culpa officia reiciendis veniam. Ea atque rerum pariatur?"
    },
    {
        name: "Backend Development",
        description: "Developing server-side logic, databases, and APIs to power web applications.Lorem ipsum dolor sit amet consectetur adipisicing elit. Explicabo ipsa est ab distinctio eius fugit perferendis odio at dolorum? Voluptate id fugiat atque error non aperiam, ipsa maiores reprehenderit minus! Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatem earum rerum, maxime corrupti soluta qui minus consequatur quaerat, libero itaque numquam dolorum nemo quisquam necessitatibus asperiores ratione consectetur at optio voluptas nam, culpa officia reiciendis veniam. Ea atque rerum pariatur?"
    },
    {
        name: "E-commerce Solutions",
        description: "Implementing online stores with secure payment gateways and product management.Lorem ipsum dolor sit amet consectetur adipisicing elit. Explicabo ipsa est ab distinctio eius fugit perferendis odio at dolorum? Voluptate id fugiat atque error non aperiam, ipsa maiores reprehenderit minus! Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatem earum rerum, maxime corrupti soluta qui minus consequatur quaerat, libero itaque numquam dolorum nemo quisquam necessitatibus asperiores ratione consectetur at optio voluptas nam, culpa officia reiciendis veniam. Ea atque rerum pariatur?"
    }
];
// Select the UL element where service items will be rendered
const serviceDetailUL = document.querySelector('.serviceDetailUL');

/**
 * Adds a fade-out transition to an element, then calls a callback.
 */
function fadeOut(element, callback) {
    element.style.transition = 'opacity 0.3s';
    element.style.opacity = '0';
    setTimeout(() => {
        callback();
        // Reset for next fade-in
        element.style.transition = '';
        element.style.opacity = '';
    }, 300);
}

/**
 * Adds a fade-in transition to an element.
 */
function fadeIn(element) {
    element.style.opacity = '0';
    element.style.transition = 'opacity 0.3s';
    // Force reflow
    void element.offsetWidth;
    element.style.opacity = '1';
    setTimeout(() => {
        element.style.transition = '';
        element.style.opacity = '';
    }, 300);
}

/**
 * Renders the list of all web development services.
 * Each list item shows the service name and a down arrow button.
 * Clicking a list item expands it to show its description.
 */
function renderServiceList(withTransition = true) {
    const render = () => {
        // Clear any existing list items
        serviceDetailUL.innerHTML = '';
        // Loop through each service and create a list item
        webDevServices.forEach((service, idx) => {
            const li = document.createElement('li');
            li.className = 'service-item';
            // Set the inner HTML with service name and dropdown button
            li.innerHTML = `
                <span class="service-name">${service.name}</span>
                <button class="dropdown-btn" aria-label="Show details"><svg width="20" height="20" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="chevron-down"><path id="Icon" d="M18 27L33.8787 42.8787C35.0503 44.0503 36.9497 44.0503 38.1213 42.8787L54 27" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g></svg></button>
            `;
            // Add click event to expand the selected service
            li.addEventListener('click', function handleClick(e) {
                if (e.target.tagName === 'BUTTON') e.stopPropagation();
                renderExpandedService(idx);
            });
            serviceDetailUL.appendChild(li);
        });
        if (withTransition) fadeIn(serviceDetailUL);
    };
    if (withTransition) {
        fadeOut(serviceDetailUL, render);
    } else {
        render();
    }
}

/**
 * Renders a single expanded service item.
 * Shows the service name, an up arrow button, and the description.
 * Clicking the item collapses it back to the full list.
 * @param {number} idx - Index of the service to expand
 */
function renderExpandedService(idx) {
    fadeOut(serviceDetailUL, () => {
        serviceDetailUL.innerHTML = '';
        const service = webDevServices[idx];
        const li = document.createElement('li');
        li.className = 'service-item';
        li.innerHTML = `
            <span class="service-name" ">${service.name}</span>
            <button class="dropdown-btn" aria-label="Hide details"><svg width="20" height="20" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="chevron-up"><path id="Icon" d="M18 45L33.8787 29.1213C35.0503 27.9497 36.9497 27.9497 38.1213 29.1213L54 45" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g></svg></button>
            <div class="service-description" >${service.description}</div>
        `;
        li.addEventListener('click', function handleCollapse(e) {
            if (e.target.tagName === 'BUTTON') e.stopPropagation();
            renderServiceList();
        });
        serviceDetailUL.appendChild(li);
        fadeIn(serviceDetailUL);
    });
}

// Initial render of the service list when the script loads
renderServiceList(false);



// ------------------------------------------hero floating images animation-----------------------------------------------------

// Helper to create and animate an image over .hero
function createFloatingImage({ src, className, pathFn, duration }) {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    const img = document.createElement('img');
    img.src = src;
    img.className = className;
    img.style.position = 'absolute';
    img.style.pointerEvents = 'none';
    img.style.zIndex = 2;
    img.style.width = '60px';
    img.style.height = '60px';
    img.style.opacity = '0.85';
    hero.appendChild(img);

    let start = performance.now();

    function animate(now) {
        const t = ((now - start) % duration) / duration;
        const { x, y } = pathFn(t, hero);
        img.style.left = `${x}px`;
        img.style.top = `${y}px`;
        requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
}

// Get hero bounding box for positioning
function getHeroRect() {
    const hero = document.querySelector('.hero');
    return hero ? hero.getBoundingClientRect() : { width: 600, height: 400 };
}

// Animation paths for each image
function codeBracketPath(t, hero) {
    // Elliptical orbit, top-left to bottom-right
    const rect = hero.getBoundingClientRect();
    const a = rect.width * 0.35, b = rect.height * 0.25;
    const cx = rect.width * 0.25, cy = rect.height * 0.35;
    const angle = 2 * Math.PI * t;
    return {
        x: cx + a * Math.cos(angle),
        y: cy + b * Math.sin(angle)
    };
}

function computerPath(t, hero) {
    // Sine wave horizontally across the hero section
    const rect = hero.getBoundingClientRect();
    const x = rect.width * 0.1 + (rect.width * 0.8) * t;
    const y = rect.height * 0.7 + Math.sin(2 * Math.PI * t) * 40;
    return { x, y };
}

function webPath(t, hero) {
    // Figure-eight (lemniscate) path
    const rect = hero.getBoundingClientRect();
    const a = rect.width * 0.2, b = rect.height * 0.18;
    const cx = rect.width * 0.7, cy = rect.height * 0.3;
    const angle = 2 * Math.PI * t;
    return {
        x: cx + a * Math.sin(angle),
        y: cy + b * Math.sin(angle) * Math.cos(angle)
    };
}

// Wait for DOM to ensure .hero exists
window.addEventListener('DOMContentLoaded', () => {
    createFloatingImage({
        src: 'images/codeBracket.svg',
        className: 'floating-code-bracket',
        pathFn: codeBracketPath,
        duration: 7000
    });
    createFloatingImage({
        src: 'images/computer.svg',
        className: 'floating-computer',
        pathFn: computerPath,
        duration: 9000
    });
    createFloatingImage({
        src: 'images/web.svg',
        className: 'floating-web',
        pathFn: webPath,
        duration: 8000
    });
});


// --------------------------------hamburger icon ------------------------------------------------------
// Responsive navbar logic for <=750px
(function () {
    const NAV_BREAKPOINT = 750;
    let mobileNavBar = null;
    let hamburgerBtn = null;

    function createMobileNavBar() {
        // Remove if already exists
        if (mobileNavBar) mobileNavBar.remove();

        // Create mobile navbar container
        mobileNavBar = document.createElement('div');
        mobileNavBar.className = 'mobile-navbar';
        mobileNavBar.style.position = 'sticky';
        mobileNavBar.style.top = '0';
        mobileNavBar.style.left = '0';
        mobileNavBar.style.width = '100vw';
        mobileNavBar.style.height = '60px';
        mobileNavBar.style.background = '#fff';
        mobileNavBar.style.display = 'flex';
        mobileNavBar.style.justifyContent = 'space-between';
        mobileNavBar.style.alignItems = 'center';
        mobileNavBar.style.zIndex = '1001';
        mobileNavBar.style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)';
        // mobileNavBar.style.padding = '0 16px';

        // Hamburger button (left)
        hamburgerBtn = document.createElement('button');
        hamburgerBtn.className = 'hamburger-btn';
        hamburgerBtn.style.background = 'none';
        hamburgerBtn.style.border = 'none';
        hamburgerBtn.style.cursor = 'pointer';
        hamburgerBtn.style.width = '40px';
        hamburgerBtn.style.height = '40px';
        hamburgerBtn.style.display = 'flex';
        hamburgerBtn.style.alignItems = 'center';
        hamburgerBtn.style.justifyContent = 'center';
        hamburgerBtn.innerHTML = `
            <svg width="28" height="28" viewBox="0 0 24 24"><rect y="4" width="24" height="2" rx="1" fill="#222"/><rect y="11" width="24" height="2" rx="1" fill="#222"/><rect y="18" width="24" height="2" rx="1" fill="#222"/></svg>
        `;

        // Logo image (right)
        const logoImg = document.createElement('img');
        logoImg.src = 'images/logo.svg';
        logoImg.alt = 'Logo';
        logoImg.style.height = '40px';
        logoImg.style.width = 'auto';

        mobileNavBar.appendChild(hamburgerBtn);
        mobileNavBar.appendChild(logoImg);

        // Insert before main content so it doesn't overlap
        document.body.insertBefore(mobileNavBar, document.body.firstChild);

        // Hamburger click: show .nav, hide mobile navbar
        hamburgerBtn.onclick = function () {
            const nav = document.querySelector('.nav');
            if (nav) {
                nav.style.left = '0';
                nav.style.transition = 'left 0.3s';
            }
            mobileNavBar.style.display = 'none';
        };
    }

    function addCloseButtonToNav() {
        const nav = document.querySelector('.nav');
        if (!nav) return;
        // Only add if not already present
        if (nav.querySelector('.nav-close-btn')) return;

        const logo = nav.querySelector('.logo');
        if (!logo) return;

        const closeBtn = document.createElement('button');
        closeBtn.className = 'nav-close-btn';
        closeBtn.style.background = 'none';
        closeBtn.style.border = 'none';
        closeBtn.style.cursor = 'pointer';
        closeBtn.style.marginLeft = '12px';
        closeBtn.style.fontSize = '24px';
        closeBtn.style.display = 'flex';
        closeBtn.style.alignItems = 'center';
        closeBtn.style.justifyContent = 'center';
        closeBtn.innerHTML = `
            <svg width="28" height="28" viewBox="0 0 24 24"><line x1="5" y1="5" x2="19" y2="19" stroke="#222" stroke-width="2" stroke-linecap="round"/><line x1="19" y1="5" x2="5" y2="19" stroke="#222" stroke-width="2" stroke-linecap="round"/></svg>
        `;
        closeBtn.onclick = function (e) {
            e.stopPropagation();
            nav.style.left = '-100%';
            nav.style.transition = 'left 0.3s';
            if (mobileNavBar) mobileNavBar.style.display = 'flex';
        };

        logo.appendChild(closeBtn);
    }

    function removeMobileNavBar() {
        if (mobileNavBar) {
            mobileNavBar.remove();
            mobileNavBar = null;
        }
    }

    function removeCloseButtonFromNav() {
        const nav = document.querySelector('.nav');
        if (!nav) return;
        const closeBtn = nav.querySelector('.nav-close-btn');
        if (closeBtn) closeBtn.remove();
    }

    function handleResize() {
        if (window.innerWidth <= NAV_BREAKPOINT) {
            createMobileNavBar();
            addCloseButtonToNav();
            // Hide .nav by default
            const nav = document.querySelector('.nav');
            if (nav) {
                nav.style.left = '-100%';
                nav.style.position = 'fixed';
                nav.style.top = '0';
                nav.style.left = '-100%';
                nav.style.width = '80vw';
                nav.style.height = '102vh';
                nav.style.zIndex = '1002';
                nav.style.background = '#fff';
                nav.style.transition = 'left 0.3s';
            }
        } else {
            removeMobileNavBar();
            removeCloseButtonFromNav();
            // Reset .nav styles
            const nav = document.querySelector('.nav');
            if (nav) {
                nav.style.left = '';
                nav.style.position = '';
                nav.style.top = '';
                nav.style.width = '';
                nav.style.height = '';
                nav.style.zIndex = '';
                nav.style.background = '';
                nav.style.transition = '';
            }
        }
    }

    window.addEventListener('resize', handleResize);
    window.addEventListener('DOMContentLoaded', handleResize);
})();


document.addEventListener('DOMContentLoaded', () => {
    // Home link scroll
    const homeNavLink = document.querySelector('.nav a[href="#home"], .nav a.home-link');
    const heroSection = document.querySelector('.hero');
    if (homeNavLink && heroSection) {
        homeNavLink.addEventListener('click', function (e) {
            e.preventDefault();
            heroSection.scrollIntoView({ behavior: 'smooth' });
            // If mobile nav is open, close it
            const nav = document.querySelector('.nav');
            if (window.innerWidth <= 750 && nav) {
                nav.style.left = '-100%';
                const mobileNavBar = document.querySelector('.mobile-navbar');
                if (mobileNavBar) mobileNavBar.style.display = 'flex';
            }
        });
    }

    // About Us link scroll
    const aboutNavLink = document.querySelector('.nav a[href="#about"], .nav a.about-link');
    const aboutSection = document.querySelector('.aboutUsSection');
    if (aboutNavLink && aboutSection) {
        aboutNavLink.addEventListener('click', function (e) {
            e.preventDefault();
            aboutSection.scrollIntoView({ behavior: 'smooth' });
            const nav = document.querySelector('.nav');
            if (window.innerWidth <= 750 && nav) {
                nav.style.left = '-100%';
                const mobileNavBar = document.querySelector('.mobile-navbar');
                if (mobileNavBar) mobileNavBar.style.display = 'flex';
            }
        });
    }

    // Project link scroll
    const projectNavLink = document.querySelector('.nav a[href="#project"], .nav a.project-link');
    const projectSection = document.querySelector('.projectDetailSection');
    if (projectNavLink && projectSection) {
        projectNavLink.addEventListener('click', function (e) {
            e.preventDefault();
            projectSection.scrollIntoView({ behavior: 'smooth' });
            const nav = document.querySelector('.nav');
            if (window.innerWidth <= 750 && nav) {
                nav.style.left = '-100%';
                const mobileNavBar = document.querySelector('.mobile-navbar');
                if (mobileNavBar) mobileNavBar.style.display = 'flex';
            }
        });
    }

    // Services link scroll
    const servicesNavLink = document.querySelector('.nav a[href="#services"], .nav a.services-link');
    const servicesSection = document.querySelector('.serviceDetailSection');
    if (servicesNavLink && servicesSection) {
        servicesNavLink.addEventListener('click', function (e) {
            e.preventDefault();
            servicesSection.scrollIntoView({ behavior: 'smooth' });
            const nav = document.querySelector('.nav');
            if (window.innerWidth <= 750 && nav) {
                nav.style.left = '-100%';
                const mobileNavBar = document.querySelector('.mobile-navbar');
                if (mobileNavBar) mobileNavBar.style.display = 'flex';
            }
        });
    }
});
