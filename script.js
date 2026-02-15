document.addEventListener('DOMContentLoaded', () => {
    // Navbar Functionality
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.querySelector('.navbar');

    // Hamburger menu toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    });

    // Close menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.classList.remove('no-scroll');
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Scroll Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-in-up');
    animatedElements.forEach(el => observer.observe(el));

    // Accordion Functionality
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const isOpen = item.classList.contains('open');

            // Close all other items
            document.querySelectorAll('.accordion-item').forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('open');
                    const icon = otherItem.querySelector('.icon');
                    if (icon) icon.textContent = '+';
                }
            });

            // Toggle current item
            item.classList.toggle('open');

            // Update icon
            const icon = header.querySelector('.icon');
            if (item.classList.contains('open')) {
                icon.textContent = '-'; // Or rotate logic in CSS
            } else {
                icon.textContent = '+';
            }
        });
    });
    // Pricing Add-on Logic
    const addOnBtn = document.querySelector('.btn-add-on');
    const priceEssential = document.getElementById('price-essential');
    const priceGrowth = document.getElementById('price-growth');

    let addOnActive = false;
    const basePrices = {
        essential: 2500,
        growth: 4000
    };
    const addOnPrice = 800;

    if (addOnBtn) {
        addOnBtn.addEventListener('click', () => {
            addOnActive = !addOnActive;

            // Toggle button state
            addOnBtn.classList.toggle('selected');

            // Update prices
            const newEssential = basePrices.essential + (addOnActive ? addOnPrice : 0);
            const newGrowth = basePrices.growth + (addOnActive ? addOnPrice : 0);

            if (priceEssential) priceEssential.textContent = newEssential.toLocaleString();
            if (priceGrowth) priceGrowth.textContent = newGrowth.toLocaleString();

            // Simple animation effect on price change
            [priceEssential, priceGrowth].forEach(el => {
                if (el) {
                    el.style.transition = 'opacity 0.2s ease';
                    el.style.opacity = '0';
                    setTimeout(() => {
                        el.style.opacity = '1';
                    }, 50);
                }
            });
        });
    }
});
