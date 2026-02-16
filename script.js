// Init AOS
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// Sticky Header & Back to Top and Navbar interactions
const navbar = document.querySelector('.navbar');
const btnTop = document.querySelector('.btn-top');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    if (btnTop) {
        if (window.scrollY > 500) {
            btnTop.classList.add('show');
        } else {
            btnTop.classList.remove('show');
        }
    }
});

if(btnTop) {
    btnTop.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Counter Animation
const counters = document.querySelectorAll('.counter');
const speed = 200; 

const animateCounters = () => {
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const inc = target / speed;
            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 20);
            } else {
                counter.innerText = target + "+";
            }
        };
        updateCount();
    });
};

// Intersection Observer for Counters
let counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroSection = document.querySelector('.hero-section');
if (heroSection) {
    counterObserver.observe(heroSection);
}


// Product Filter
function filterProducts(category) {
    const products = document.querySelectorAll('.product-col');
    
    // Update buttons
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    
    // Find active button safely
    const activeBtn = document.querySelector(`.filter-btn[data-filter='${category}']`);
    if(activeBtn) activeBtn.classList.add('active');

    // Filter Logic
    if (category === 'all') {
        products.forEach(p => {
             p.style.display = 'block';
             // small animation
             p.style.opacity = '0';
             setTimeout(() => p.style.opacity = '1', 100);
        });
    } else {
        products.forEach(p => {
            if (p.classList.contains(category)) {
                p.style.display = 'block';
                setTimeout(() => p.style.opacity = '1', 100);
            } else {
                p.style.display = 'none';
                p.style.opacity = '0';
            }
        });
    }
}

// Event Listeners for Filter
document.addEventListener('DOMContentLoaded', () => {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const filterValue = this.getAttribute('data-filter');
            filterProducts(filterValue);
        });
    });
    
    // Mobile Menu Toggle Fix (if needed)
    const navLinks = document.querySelectorAll('.nav-link');
    const menuToggle = document.getElementById('navbarNav');
    const bsCollapse = new bootstrap.Collapse(menuToggle, {toggle:false});
    
    navLinks.forEach((l) => {
        if(!l.classList.contains('dropdown-toggle')){
             l.addEventListener('click', () => {
                 if(menuToggle.classList.contains('show')) bsCollapse.hide();
             });
        }
    });
    
    // Form Submission
    const form = document.getElementById('contactForm');
    if(form){
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert("Thank you for your inquiry! We will get back to you soon.");
            form.reset();
        });
    }
});
