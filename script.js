document.addEventListener('DOMContentLoaded', () => {

    // ─────────────────────────────────────────────
    // 1. MEDIA GALLERY FILTERING & PAGINATION
    // ─────────────────────────────────────────────
    const filterBtns   = document.querySelectorAll('.filter-btn');
    const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
    const prevPageBtn  = document.getElementById('prev-page');
    const nextPageBtn  = document.getElementById('next-page');
    const pageIndicator = document.getElementById('page-indicator');

    const ITEMS_PER_PAGE = 8;
    let currentPage = 1;
    let currentFilter = 'all';
    let filteredItems = [...galleryItems]; 

    function renderGallery() {
        // Filter the items first based on currentFilter
        filteredItems = galleryItems.filter(item => {
            return currentFilter === 'all' || item.classList.contains(currentFilter);
        });

        // Check if pagination controls exist
        const hasPagination = prevPageBtn || nextPageBtn || pageIndicator;
        
        if (!hasPagination) {
            galleryItems.forEach(item => {
                if (currentFilter === 'all' || item.classList.contains(currentFilter)) {
                    item.style.display = 'block';
                    item.style.animation = 'fadeIn 0.45s ease forwards';
                } else {
                    item.style.display = 'none';
                }
            });
            return;
        }

        const totalPages = Math.ceil(filteredItems.length / ITEMS_PER_PAGE) || 1;
        
        // Boundaries
        if (currentPage > totalPages) currentPage = totalPages;
        if (currentPage < 1) currentPage = 1;

        // Update UI
        if (pageIndicator) pageIndicator.textContent = `Page ${currentPage} sur ${totalPages}`;

        // Disable/Enable buttons
        if (prevPageBtn) prevPageBtn.disabled = currentPage === 1;
        if (nextPageBtn) nextPageBtn.disabled = currentPage === totalPages;

        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        const endIndex = startIndex + ITEMS_PER_PAGE;

        // Hide all first
        galleryItems.forEach(item => item.style.display = 'none');

        // Show only paginated items
        filteredItems.slice(startIndex, endIndex).forEach(item => {
            item.style.display = 'block';
            item.style.animation = 'fadeIn 0.45s ease forwards';
        });
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            currentFilter = btn.getAttribute('data-filter');
            currentPage = 1; // Reset to page 1
            renderGallery();
        });
    });

    if (prevPageBtn) {
        prevPageBtn.addEventListener('click', () => {
            if (currentPage > 1) {
                currentPage--;
                renderGallery();
            }
        });
    }

    if (nextPageBtn) {
        nextPageBtn.addEventListener('click', () => {
            const totalPages = Math.ceil(filteredItems.length / ITEMS_PER_PAGE) || 1;
            if (currentPage < totalPages) {
                currentPage++;
                renderGallery();
            }
        });
    }

    // Initial render
    renderGallery();

    // ─────────────────────────────────────────────
    // 1B. HERO CAROUSEL SLIDER (auto-play & manual controls)
    // ─────────────────────────────────────────────
    const heroSlides = document.querySelectorAll('.hero-slide');
    const heroDots   = document.querySelectorAll('.slider-indicators .slider-dot');
    const nextBtn    = document.querySelector('.slider-arrow.next');
    const prevBtn    = document.querySelector('.slider-arrow.prev');
    
    let activeSlideIndex = 0;
    let autoPlayInterval;

    function showSlide(index) {
        if (index >= heroSlides.length) {
            activeSlideIndex = 0;
        } else if (index < 0) {
            activeSlideIndex = heroSlides.length - 1;
        } else {
            activeSlideIndex = index;
        }

        heroSlides.forEach((slide, i) => {
            slide.classList.toggle('active', i === activeSlideIndex);
        });

        heroDots.forEach((dot, i) => {
            dot.classList.toggle('active', i === activeSlideIndex);
            if (i === activeSlideIndex) {
                dot.classList.add('bg-white');
                dot.classList.remove('bg-white/50');
            } else {
                dot.classList.remove('bg-white');
                dot.classList.add('bg-white/50');
            }
        });
    }

    function startAutoPlay() {
        stopAutoPlay();
        autoPlayInterval = setInterval(() => {
            showSlide(activeSlideIndex + 1);
        }, 5000);
    }

    function stopAutoPlay() {
        if (autoPlayInterval) clearInterval(autoPlayInterval);
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            showSlide(activeSlideIndex + 1);
            startAutoPlay();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            showSlide(activeSlideIndex - 1);
            startAutoPlay();
        });
    }

    heroDots.forEach((dot, i) => {
        dot.addEventListener('click', () => {
            showSlide(i);
            startAutoPlay();
        });
    });

    if (heroSlides.length > 0) {
        startAutoPlay();
    }

    // ─────────────────────────────────────────────
    // 2. TESTIMONIALS SLIDER (arrow navigation)
    // ─────────────────────────────────────────────
    const bubbles   = document.querySelectorAll('.bubble');
    const dots      = document.querySelectorAll('.dot');
    const leftArrow = document.querySelector('.left-arrow');
    const rightArrow= document.querySelector('.right-arrow');

    // Extra testimonials data (fetched from Google Maps)
    const allTestimonials = [
        {
            name: "Sarah Sarah",
            text: '"Excellente rapport qualité/prix. 50 MAD l\'entrée pour une heure. L\'endroit est propre et le personnel est très sympathique."',
            color: "#ffb7d5"
        },
        {
            name: "Coralie Sakili",
            text: '"Super expérience pour les enfants. Très bien encadré, propre et avec un super espace de jeux. Recommande vivement !"',
            color: "#9ee0fc"
        },
        {
            name: "Ahmad Hasnaoui",
            text: '"باش يبقى ولدك او ابنتك في أمن و أمان كيدز ڤيلاج أحسن مكان... البنات كاملين متمكنات من العمل بالتوفيق"',
            color: "#b7e4c7"
        },
        {
            name: "Queen J lifestyle",
            text: '"تجربة رائعة، قضت ابنتي أجمل أيامها هناك. كنت أتركها لساعتين أو ست ساعات، وكانت في غاية السعادة."',
            color: "#ffe97d"
        },
        {
            name: "Jordan",
            text: '"Super endroit. Le plus beau parc de jeux intérieur que j\'ai vu à Tanger. Le prix est abordable et le personnel est très aimable."',
            color: "#ffb57b"
        },
        {
            name: "Khouloud Founoune",
            text: '"Weladi ki7ma9o 3la village kids o kiret7o tmak. Best place for kids in Tangier!"',
            color: "#ffcbf2"
        }
    ];

    let currentSlide = 0;
    let slidesPerView = window.innerWidth > 768 ? 2 : 1;
    let totalSlides = Math.ceil(allTestimonials.length / slidesPerView);

    function updateBubbles() {
        const startIndex = currentSlide * slidesPerView;
        
        bubbles.forEach((bubble, i) => {
            const data = allTestimonials[startIndex + i];
            if (data) {
                bubble.style.display = 'block';
                bubble.querySelector('p').textContent = data.text;
                bubble.querySelector('span').textContent = `- ${data.name}`;
                bubble.style.backgroundColor = data.color;
            } else {
                bubble.style.display = 'none';
            }
        });
    }

    function goToSlide(index) {
        currentSlide = (index + totalSlides) % totalSlides;

        dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));

        // Animate bubbles out then in
        bubbles.forEach(b => {
            b.style.opacity = '0';
            b.style.transform = 'translateY(10px)';
        });

        setTimeout(() => {
            updateBubbles();

            bubbles.forEach(b => {
                b.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                b.style.opacity = '1';
                b.style.transform = 'translateY(0)';
            });
        }, 200);
    }

    if (leftArrow)  leftArrow.addEventListener('click',  () => goToSlide(currentSlide - 1));
    if (rightArrow) rightArrow.addEventListener('click', () => goToSlide(currentSlide + 1));
    
    // Initial setup
    function setupSlider() {
        slidesPerView = window.innerWidth > 768 ? 2 : 1;
        totalSlides = Math.ceil(allTestimonials.length / slidesPerView);
        
        dots.forEach((dot, i) => {
            if (i < totalSlides) {
                dot.style.display = 'block';
                dot.onclick = () => goToSlide(i);
            } else {
                dot.style.display = 'none';
            }
        });
        
        updateBubbles();
    }

    window.addEventListener('resize', setupSlider);
    setupSlider();

    // Auto-slide every 6 seconds
    setInterval(() => goToSlide(currentSlide + 1), 6000);

    // ─────────────────────────────────────────────
    // 3. MOBILE MENU TOGGLE
    // ─────────────────────────────────────────────
    const mobileMenuIcon = document.querySelector('.mobile-toggle');
    const mobileNav     = document.querySelector('.mobile-nav-menu');

    if (mobileMenuIcon && mobileNav) {
        mobileMenuIcon.addEventListener('click', (e) => {
            e.stopPropagation();
            mobileNav.classList.toggle('open');
        });

        // Close menu on link click
        mobileNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileNav.classList.remove('open');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!mobileNav.contains(e.target) && !mobileMenuIcon.contains(e.target)) {
                mobileNav.classList.remove('open');
            }
        });
    }

    // ─────────────────────────────────────────────
    // 4. SCROLL REVEAL — fade-in sections on scroll
    // ─────────────────────────────────────────────
    const sections = Array.from(document.querySelectorAll('section'));

    const revealSection = (section, observer) => {
        if (!section) return;
        section.classList.add('revealed');
        if (observer) observer.unobserve(section);
    };

    const revealHashTarget = (hash, observer) => {
        if (!hash || hash === '#') return;
        const id = hash.startsWith('#') ? hash.slice(1) : hash;
        const target = document.getElementById(id);
        if (!target) return;
        const parentSection = target.tagName === 'SECTION' ? target : target.closest('section');
        if (parentSection) revealSection(parentSection, observer);
    };

    if ('IntersectionObserver' in window) {
        const observerOptions = {
            threshold: 0,
            rootMargin: '0px 0px 80px 0px'
        };

        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    revealSection(entry.target, revealObserver);
                }
            });
        }, observerOptions);

        const revealInViewport = () => {
            const vh = window.innerHeight || document.documentElement.clientHeight;
            sections.forEach(section => {
                if (section.classList.contains('revealed')) return;
                const rect = section.getBoundingClientRect();
                if (rect.top < vh + 80 && rect.bottom > 0) {
                    revealSection(section, revealObserver);
                }
            });
        };

        sections.forEach((section, index) => {
            section.classList.add('reveal-on-scroll');
            if (index === 0) {
                revealSection(section);
            } else {
                revealObserver.observe(section);
            }
        });

        revealInViewport();
        revealHashTarget(window.location.hash, revealObserver);

        window.addEventListener('scroll', revealInViewport, { passive: true });
        window.addEventListener('resize', revealInViewport, { passive: true });
        window.addEventListener('hashchange', () => {
            revealHashTarget(window.location.hash, revealObserver);
            revealInViewport();
        });

        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', () => {
                revealHashTarget(link.getAttribute('href'), revealObserver);
            });
        });
    } else {
        sections.forEach(section => section.classList.add('revealed'));
    }

    // ─────────────────────────────────────────────
    // 5. ANIMATED COLLAGE
    // ─────────────────────────────────────────────
    const collageSlots = document.querySelectorAll('.collage-slot');
    
    collageSlots.forEach(slot => {
        const imgs = slot.querySelectorAll('img');
        if (imgs.length <= 1) return;  
        
        let currentIdx = 0;
        // Randomize the start interval slightly so they don't all change at the exact same millisecond
        setTimeout(() => {
            setInterval(() => {
                imgs[currentIdx].classList.remove('active');
                currentIdx = (currentIdx + 1) % imgs.length;
                imgs[currentIdx].classList.add('active');
            }, 4000); // changes every 4 seconds
        }, Math.random() * 2000);  
    });

    // ─────────────────────────────────────────────
    // 6. DYNAMIC COPYRIGHT YEAR
    // ─────────────────────────────────────────────
    const currentYearEl = document.getElementById('current-year');
    if (currentYearEl) {
        currentYearEl.textContent = new Date().getFullYear();
    }

    // ─────────────────────────────────────────────
    // 7. REGLEMENT CARDS — READ MORE / VOIR PLUS
    // ─────────────────────────────────────────────
    const regToggleBtns = document.querySelectorAll('.reg-toggle-btn');
    regToggleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const card = btn.closest('.reg-card');
            const moreContent = card ? card.querySelector('.reg-more-content') : null;
            const btnSpan = btn.querySelector('span');
            const icon = btn.querySelector('i');

            if (moreContent) {
                const isCurrentlyHidden = moreContent.style.display === 'none' || getComputedStyle(moreContent).display === 'none';
                if (isCurrentlyHidden) {
                    moreContent.style.display = 'block';
                    moreContent.classList.remove('hidden');
                    if (btnSpan) btnSpan.textContent = 'Voir moins';
                    if (icon) icon.style.transform = 'rotate(180deg)';
                } else {
                    moreContent.style.display = 'none';
                    moreContent.classList.add('hidden');
                    if (btnSpan) btnSpan.textContent = 'Voir plus';
                    if (icon) icon.style.transform = 'rotate(0deg)';
                }
            }
        });
    });

    // ─────────────────────────────────────────────
    // 8. LANGUAGE SWITCHER (GOOGLE TRANSLATE INTEGRATION)
    // ─────────────────────────────────────────────
    const langDropdownBtn = document.getElementById('langDropdownBtn');
    const langDropdownMenu = document.getElementById('langDropdownMenu');

    if (langDropdownBtn && langDropdownMenu) {
        langDropdownBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            langDropdownMenu.classList.toggle('hidden');
        });

        document.addEventListener('click', (e) => {
            if (!langDropdownBtn.contains(e.target) && !langDropdownMenu.contains(e.target)) {
                langDropdownMenu.classList.add('hidden');
            }
        });
    }

    // Initialize Language UI on load
    const savedCookie = getCookie('googtrans');
    let currentLang = 'fr';
    if (savedCookie) {
        const parts = savedCookie.split('/');
        if (parts.length >= 3 && parts[2]) {
            currentLang = parts[2].toLowerCase();
        }
    } else if (localStorage.getItem('userSelectedLang')) {
        currentLang = localStorage.getItem('userSelectedLang');
    }
    updateLangUI(currentLang);

});

// Helper Cookie functions
function getCookie(name) {
    const v = document.cookie.match('(^|;) ?' + name + '=([^;]*)(;|$)');
    return v ? v[2] : null;
}

function setCookie(name, value, days) {
    const d = new Date();
    d.setTime(d.getTime() + 24 * 60 * 60 * 1000 * (days || 365));
    const expires = "expires=" + d.toUTCString();
    const domain = window.location.hostname;
    document.cookie = name + "=" + value + ";" + expires + ";path=/;";
    if (domain && domain !== 'localhost' && !domain.includes('127.0.0.1')) {
        document.cookie = name + "=" + value + ";" + expires + ";path=/;domain=" + domain + ";";
        document.cookie = name + "=" + value + ";" + expires + ";path=/;domain=." + domain + ";";
    }
}

function updateLangUI(lang) {
    const langLabel = document.getElementById('currentLangLabel');
    if (langLabel) {
        langLabel.textContent = lang.toUpperCase();
    }

    // Checkmarks in dropdown
    document.querySelectorAll('.lang-check').forEach(el => el.classList.add('hidden'));
    const activeCheck = document.querySelector(`.lang-check-${lang}`);
    if (activeCheck) activeCheck.classList.remove('hidden');

    // Mobile buttons styling
    document.querySelectorAll('.mobile-lang-btn').forEach(btn => {
        btn.classList.remove('bg-pink-500', 'text-white', 'shadow-xs');
        btn.classList.add('bg-white', 'text-gray-700', 'border', 'border-gray-200');
    });
    const activeMobileBtn = document.querySelector(`.lang-btn-${lang}`);
    if (activeMobileBtn) {
        activeMobileBtn.classList.remove('bg-white', 'text-gray-700', 'border', 'border-gray-200');
        activeMobileBtn.classList.add('bg-pink-500', 'text-white', 'shadow-xs');
    }
}

window.setAppLanguage = function(lang) {
    const targetLang = lang.toLowerCase();
    
    // Save googtrans cookie
    setCookie('googtrans', `/fr/${targetLang}`);
    localStorage.setItem('userSelectedLang', targetLang);
    updateLangUI(targetLang);

    // Trigger Google Translate combo if element exists
    const teCombo = document.querySelector('.goog-te-combo');
    if (teCombo) {
        teCombo.value = targetLang;
        teCombo.dispatchEvent(new Event('change'));
    } else {
        window.location.reload();
    }
};

// ─────────────────────────────────────────────
// PERMANENTLY REMOVE GOOGLE TRANSLATE BANNER FRAME & BODY OFFSET
// ─────────────────────────────────────────────
const removeGoogleTranslateBar = () => {
    document.body.style.top = '0px';
    document.body.style.position = 'static';
    document.body.style.marginTop = '0px';

    const frames = document.querySelectorAll('.goog-te-banner-frame, iframe.goog-te-banner-frame, #goog-gt-tt, .goog-te-balloon-frame');
    frames.forEach(frame => {
        if (frame && frame.parentNode) {
            frame.parentNode.removeChild(frame);
        }
    });
};

if (document.body) {
    const observer = new MutationObserver(removeGoogleTranslateBar);
    observer.observe(document.body, { attributes: true, attributeFilter: ['style'] });
}

window.addEventListener('load', removeGoogleTranslateBar);
window.addEventListener('DOMContentLoaded', removeGoogleTranslateBar);
setInterval(removeGoogleTranslateBar, 300);
