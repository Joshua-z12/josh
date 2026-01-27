 // Initialize AOS
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100
        });

        // Particles.js Configuration
        particlesJS('particles-js', {
            particles: {
                number: { value: 80, density: { enable: true, value_area: 800 } },
                color: { value: '#ffffff' },
                shape: { type: 'circle' },
                opacity: { value: 0.5, random: false },
                size: { value: 3, random: true },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: '#ffffff',
                    opacity: 0.4,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 2,
                    direction: 'none',
                    random: false,
                    straight: false,
                    out_mode: 'out',
                    bounce: false
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: { enable: true, mode: 'repulse' },
                    onclick: { enable: true, mode: 'push' },
                    resize: true
                }
            },
            retina_detect: true
        });

        // Dark Mode Toggle
        const themeToggle = document.getElementById('themeToggle');
        const body = document.body;

        themeToggle.addEventListener('click', () => {
            body.classList.toggle('dark-mode');
            const icon = themeToggle.querySelector('i');
            if (body.classList.contains('dark-mode')) {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
            } else {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
            }
        });

        // Header Scroll Effect
        const header = document.getElementById('header');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                header.classList.add('header-scrolled');
            } else {
                header.classList.remove('header-scrolled');
            }
        });

        // Mobile Menu
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const mobileMenu = document.getElementById('mobileMenu');
        const closeMobileMenu = document.getElementById('closeMobileMenu');
        const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.add('active');
        });

        closeMobileMenu.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });

        mobileNavLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
            });
        });

        // Smooth Scroll
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    const headerOffset = 80;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
// Counter Animation
const counters = document.querySelectorAll('.counter');
const speed = 2000; // You can adjust this to change the animation speed

const animateCounters = () => {
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        let count = 0; // Start from 0

        const updateCount = () => {
            const inc = Math.ceil(target / speed); // Increment based on the target and speed

            if (count < target) {
                count += inc; // Increase count
                if (count > target) count = target; // Ensure count doesn't exceed target
                counter.innerText = count + '%'; // Update text with percentage
                setTimeout(updateCount, 1); // Update every millisecond
            } else {
                counter.innerText = target + '%'; // Ensure the final value is displayed correctly
            }
        };

        updateCount(); // Start the counting
    });
};

// Call the function to start the animation
animateCounters();


        // Trigger counter animation on scroll
        const counterSection = document.querySelector('.hero');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        if (counterSection) {
            observer.observe(counterSection);
        }

        // Price Calculator
        const priceCalculator = document.getElementById('priceCalculator');
        const priceResult = document.getElementById('priceResult');

        // Price data
        const prices = {
            productType: {
                windows: 100,
                structural: 350,
                cladding: 400,
                railings: 500,
                custom: 250,
            },
            materialGrade: {
                standard: 0.5,
                premium: 0.8,
                marine: 1,
                architectural: 1.2
            },
            finishType: {
                mill: 0,
                anodized: 0,
                powder: 0,
                wood: 0
            },
            colorType: {
                silver: 1.0,
                white: 1.05,
                black: 1.1,
                bronze: 1.1,
                custom: 1.2
            },
            thickness: {
                1.5: 1.0,
                2.0: 1.1,
                2.5: 1.2,
                3.0: 1.3,
                4.0: 1.5,
                5.0: 1.7
            }
        };

        priceCalculator.addEventListener('submit', (e) => {
            e.preventDefault();

            const productType = document.getElementById('productType').value;
            const materialGrade = document.getElementById('materialGrade').value;
            const finishType = document.getElementById('finishType').value;
            const colorType = document.getElementById('colorType').value;
            const width = parseFloat(document.getElementById('width').value);
            const height = parseFloat(document.getElementById('height').value);
            const quantity = parseInt(document.getElementById('quantity').value);
            const thickness = document.getElementById('thickness').value;
            const installation = document.getElementById('installation').checked;
            const delivery = document.getElementById('delivery').checked;
            const warranty = document.getElementById('warranty').checked;

            // Calculate base price
            const basePrice = prices.productType[productType] || 0;
            const area = width * height;
            
            // Calculate material cost
            const materialMultiplier = prices.materialGrade[materialGrade] || 1;
            const finishMultiplier = prices.finishType[finishType] || 1;
            const colorMultiplier = prices.colorType[colorType] || 1;
            const thicknessMultiplier = prices.thickness[thickness] || 1;

            const materialCost = basePrice * area * materialMultiplier * finishMultiplier * colorMultiplier * thicknessMultiplier;

            // Calculate additional costs
            let additionalCost = 0;
            if (installation) additionalCost += materialCost * 0.15;
            if (delivery) additionalCost += 100;
            if (warranty) additionalCost += materialCost * 0.05;

            // Calculate total
            const subtotal = ((materialCost + additionalCost) * quantity) + basePrice;
            const total = subtotal;

            // Display results
            document.getElementById('basePrice').textContent = `$${basePrice.toFixed(2)}`;
            document.getElementById('materialCost').textContent = `$${materialCost.toFixed(2)}`;
            document.getElementById('finishCost').textContent = `$${(materialCost * (finishMultiplier - 1)).toFixed(2)}`;
            document.getElementById('additionalCost').textContent = `$${additionalCost.toFixed(2)}`;
            document.getElementById('totalPrice').textContent = `$${total.toFixed(2)}`;
            document.getElementById('finalPrice').textContent = `$${total.toFixed(2)}`;

            priceResult.classList.remove('hidden');
            priceResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });

         // FAQ Accordion
         
        const faqItems = document.querySelectorAll('.faq-item');
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                
                // Close all items
                faqItems.forEach(i => i.classList.remove('active'));
                
                // Open clicked item if it wasn't active
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        });



        // Gallery Filter
        const galleryFilters = document.querySelectorAll('.gallery-filter');
        const galleryItems = document.querySelectorAll('.gallery-item');

        galleryFilters.forEach(filter => {
            filter.addEventListener('click', () => {
                // Remove active class from all filters
                galleryFilters.forEach(f => f.classList.remove('active'));
                filter.classList.add('active');

                const filterValue = filter.getAttribute('data-filter');

                galleryItems.forEach(item => {
                    if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 10);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.8)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });

        // Contact Form
        const contactForm = document.getElementById('contactForm');
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });

        // Form Validation
        const inputs = document.querySelectorAll('.form-input, .calc-input');
        inputs.forEach(input => {
            input.addEventListener('invalid', (e) => {
                e.preventDefault();
                input.style.borderColor = '#ef4444';
            });

            input.addEventListener('input', () => {
                input.style.borderColor = '';
            });
        });

        // Parallax Effect
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('[data-aos]');
            
            parallaxElements.forEach(element => {
                const speed = 0.5;
                const yPos = -(scrolled * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
        });

        // Loading Animation
        window.addEventListener('load', () => {
            document.body.style.opacity = '0';
            setTimeout(() => {
                document.body.style.transition = 'opacity 0.5s ease';
                document.body.style.opacity = '1';
            }, 100);
        });

        // Prevent form resubmission on page refresh
        if (window.history.replaceState) {
            window.history.replaceState(null, null, window.location.href);
        }








        // JavaScript to set dark mode on page load
document.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('dark-mode');
    const themeToggle = document.getElementById('themeToggle');
    
    // Update icon to reflect dark mode
    const icon = themeToggle.querySelector('i');
    icon.classList.remove('fa-sun');
    icon.classList.add('fa-moon'); // Assuming moon icon represents dark mode
});


themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const icon = themeToggle.querySelector('i');
    
    if (document.body.classList.contains('dark-mode')) {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    } else {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    }
});



// Function to set theme on load based on local storage
document.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-mode');
        const icon = themeToggle.querySelector('i');
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
});

// Update the local storage when toggling
themeToggle.addEventListener('click', () => {
    const isDarkMode = document.body.classList.toggle('dark-mode');
    const icon = themeToggle.querySelector('i');

    if (isDarkMode) {
        localStorage.setItem('theme', 'dark');
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    } else {
        localStorage.setItem('theme', 'light');
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    }
});