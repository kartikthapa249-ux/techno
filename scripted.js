// // const pBox = document.querySelector(".parallax-box");
// // const pImg = pBox.querySelector("img");

// // function moveImage() {
// //     const rect = pBox.getBoundingClientRect();
// //     const vh = window.innerHeight;

// //     // 0 = box abhi screen ke neeche se aa raha hai, 1 = upar se nikal gaya
// //     let progress = (vh - rect.top) / (vh + rect.height);
// //     progress = Math.min(1, Math.max(0, progress));

// //     const extra = pImg.offsetHeight - pBox.offsetHeight;   // photo ka extra hissa
// //     pImg.style.transform = `translateY(${-extra * progress}px)`;
// // }

// // window.addEventListener("scroll", moveImage, { passive: true });
// // window.addEventListener("resize", moveImage);
// // moveImage();

const heroSwiper = new Swiper('.slider', {
    wrapperClass: 'slides-track',
    slideClass: 'slide',
    loop: true,
    grabCursor: true,
    autoplay: { delay: 4000, disableOnInteraction: false },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
});

const mobileMenuButton = document.querySelector('.mobile-menu-button');
const mobileMenuClose = document.querySelector('.mobile-menu__close');
const mobileMenuBackdrop = document.querySelector('.mobile-menu-backdrop');
const mobileMenu = document.querySelector('.mobile-menu');

function setMobileMenu(open) {
    document.body.classList.toggle('mobile-menu-open', open);
    if (mobileMenuButton) {
        mobileMenuButton.setAttribute('aria-expanded', String(open));
    }
    if (mobileMenu) {
        mobileMenu.setAttribute('aria-hidden', String(!open));
    }
}

if (mobileMenuButton) {
    mobileMenuButton.addEventListener('click', () => setMobileMenu(true));
}

if (mobileMenuClose) {
    mobileMenuClose.addEventListener('click', () => setMobileMenu(false));
}

if (mobileMenuBackdrop) {
    mobileMenuBackdrop.addEventListener('click', () => setMobileMenu(false));
}

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        setMobileMenu(false);
    }
});
// 
const ringSection = document.querySelector('.ring');
if (ringSection) {
    const categoryTabs = ringSection.querySelectorAll('[data-product-target]');
    const productRows = ringSection.querySelectorAll('[data-product-view]');
    let activeRow = Array.from(productRows).find((row) => !row.hidden);
    let transitionTimer;
    let fadeInFrame;
    let transitionId = 0;

    categoryTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const selectedCategory = tab.dataset.productTarget;
            const nextRow = Array.from(productRows).find((row) => row.dataset.productView === selectedCategory);

            categoryTabs.forEach((categoryTab) => {
                categoryTab.setAttribute('aria-pressed', String(categoryTab === tab));
            });

            if (!nextRow || !activeRow) return;

            transitionId += 1;
            const currentTransitionId = transitionId;
            clearTimeout(transitionTimer);
            cancelAnimationFrame(fadeInFrame);

            if (nextRow === activeRow) {
                activeRow.classList.remove('is-fading');
                return;
            }

            const previousRow = activeRow;
            previousRow.classList.add('is-fading');
            transitionTimer = setTimeout(() => {
                if (currentTransitionId !== transitionId) return;

                previousRow.hidden = true;
                nextRow.hidden = false;
                nextRow.classList.add('is-fading');
                activeRow = nextRow;

                fadeInFrame = requestAnimationFrame(() => {
                    fadeInFrame = requestAnimationFrame(() => {
                        if (currentTransitionId === transitionId) {
                            nextRow.classList.remove('is-fading');
                        }
                    });
                });
            }, 250);
        });
    });
}

const pressThumbs = new Swiper('.press-thumbs', {
    slidesPerView: 6,
    spaceBetween: 24,
    watchSlidesProgress: true,
});

const pressCopy = new Swiper('.press-copy-swiper', {
    slidesPerView: 1,
    loop: true,
     effect: 'creative',
    creativeEffect: {
        prev: {
            opacity: 0,
            translate: [0, '-40%', 0],    
        },
        next: {
            opacity: 0,
            translate: [0, '40%', 0],   
        },
    },  
    // speed: 500, 
    thumbs: { swiper: pressThumbs },
});

const ringRow = document.querySelector('.ring-row');
if (ringRow && ringRow.querySelector('.swiper-wrapper')) {
    new Swiper(ringRow, {
        slideClass: 'swap-box',
        slidesPerView: 4,
        centeredSlides: true,
        spaceBetween: 30,
        grabCursor: true,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
    });
}

var zoomin = new Swiper('.zoom-track', {
       wrapperClass: 'zoom-box',
        slideClass: 'zoom-image',
        slidesPerView: 1,
        loop:true,
        grabCursor: true,
        zoom: true,
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        },
        // pagination: {
        //   el: '.zoom-pagination',
        //   clickable: true,
        // },
      });
