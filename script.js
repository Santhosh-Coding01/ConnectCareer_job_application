// ========================================
// Mobile Navigation Toggle
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    var mobileMenu = document.getElementById('mobileMenu');
    var navLinks = document.querySelector('.nav-links');

    if (mobileMenu) {
        mobileMenu.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            
            // Change icon
            if (navLinks.classList.contains('active')) {
                mobileMenu.textContent = '✕';
            } else {
                mobileMenu.textContent = '☰';
            }
        });
    }

    // Close menu when clicking a link
    var navItems = document.querySelectorAll('.nav-links a');
    for (var i = 0; i < navItems.length; i++) {
        navItems[i].addEventListener('click', function() {
            navLinks.classList.remove('active');
            mobileMenu.textContent = '☰';
        });
    }
});


// ========================================
// Job Application Form Submission
// ========================================
var jobForm = document.getElementById('jobForm');

if (jobForm) {
    jobForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form values
        var name = document.getElementById('name').value;
        var email = document.getElementById('email').value;
        var phone = document.getElementById('phone').value;
        var position = document.getElementById('position').value;
        var experienceYears = document.getElementById('experienceYears').value;
        var experience = document.getElementById('experience').value;
        var portfolio = document.getElementById('portfolio').value;

        // Show loading state
        var btnText = document.querySelector('.btn-text');
        var btnLoading = document.querySelector('.btn-loading');
        
        if (btnText && btnLoading) {
            btnText.style.display = 'none';
            btnLoading.style.display = 'inline';
        }

        // Simulate form submission delay
        setTimeout(function() {
            // Generate application reference number
            var refNumber = 'APP-' + Date.now().toString().slice(-8);
            
            // Get current date
            var today = new Date();
            var dateStr = today.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });

            // Create success message
            var resultDiv = document.getElementById('result');
            resultDiv.style.display = 'block';
            resultDiv.innerHTML = 
                '<h3>✅ Application Submitted Successfully!</h3>' +
                '<p><strong>Reference Number:</strong> ' + refNumber + '</p>' +
                '<p><strong>Submitted On:</strong> ' + dateStr + '</p>' +
                '<hr style="margin: 15px 0; border: none; border-top: 1px solid #27ae60;">' +
                '<p><strong>Name:</strong> ' + name + '</p>' +
                '<p><strong>Email:</strong> ' + email + '</p>' +
                '<p><strong>Phone:</strong> ' + phone + '</p>' +
                '<p><strong>Position:</strong> ' + position + '</p>' +
                '<p><strong>Experience:</strong> ' + experienceYears + ' years</p>' +
                '<p><strong>Details:</strong> ' + experience + '</p>' +
                (portfolio ? '<p><strong>Portfolio:</strong> <a href="' + portfolio + '" target="_blank">' + portfolio + '</a></p>' : '') +
                '<p style="margin-top: 20px; padding: 15px; background: #d4edda; border-radius: 8px;">📧 A confirmation email has been sent to <strong>' + email + '</strong>. Our team will review your application and contact you within 3-5 business days.</p>';

            // Reset button state
            if (btnText && btnLoading) {
                btnText.style.display = 'inline';
                btnLoading.style.display = 'none';
            }

            // Reset form
            jobForm.reset();

            // Scroll to result
            resultDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 1500);
    });
}


// ========================================
// Contact Form Submission
// ========================================
var contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        var name = document.getElementById('contactName').value;
        var email = document.getElementById('contactEmail').value;

        // Show success alert
        alert('Thank you, ' + name + '! Your message has been sent successfully. We will respond to ' + email + ' within 24 hours.');

        // Reset form
        contactForm.reset();
    });
}


// ========================================
// Job Filter Functionality
// ========================================
var filterButtons = document.querySelectorAll('.filter-btn');
var jobCards = document.querySelectorAll('.job-card');

for (var i = 0; i < filterButtons.length; i++) {
    filterButtons[i].addEventListener('click', function() {
        // Remove active class from all buttons
        for (var j = 0; j < filterButtons.length; j++) {
            filterButtons[j].classList.remove('active');
        }
        
        // Add active class to clicked button
        this.classList.add('active');

        var filter = this.getAttribute('data-filter');

        // Filter job cards
        for (var k = 0; k < jobCards.length; k++) {
            var card = jobCards[k];
            var category = card.getAttribute('data-category');

            if (filter === 'all' || category === filter) {
                card.classList.remove('hidden');
                card.style.display = 'block';
            } else {
                card.classList.add('hidden');
                card.style.display = 'none';
            }
        }
    });
}


// ========================================
// Testimonial Slider
// ========================================
var testimonialCards = document.querySelectorAll('.testimonial-card');
var dots = document.querySelectorAll('.dot');
var currentSlide = 0;

function showSlide(index) {
    // Hide all slides
    for (var i = 0; i < testimonialCards.length; i++) {
        testimonialCards[i].classList.remove('active');
        dots[i].classList.remove('active');
    }

    // Show selected slide
    testimonialCards[index].classList.add('active');
    dots[index].classList.add('active');
}

// Add click events to dots
for (var i = 0; i < dots.length; i++) {
    dots[i].addEventListener('click', function() {
        var index = parseInt(this.getAttribute('data-index'));
        currentSlide = index;
        showSlide(currentSlide);
    });
}

// Auto-rotate testimonials every 5 seconds
setInterval(function() {
    currentSlide++;
    if (currentSlide >= testimonialCards.length) {
        currentSlide = 0;
    }
    showSlide(currentSlide);
}, 5000);


// ========================================
// Statistics Counter Animation
// ========================================
var statNumbers = document.querySelectorAll('.stat-number');
var statsAnimated = false;

function animateStats() {
    for (var i = 0; i < statNumbers.length; i++) {
        var stat = statNumbers[i];
        var target = parseInt(stat.getAttribute('data-target'));
        var duration = 2000;
        var step = target / (duration / 16);
        var current = 0;

        (function(stat, target, step) {
            var interval = setInterval(function() {
                current += step;
                if (current >= target) {
                    stat.textContent = target.toLocaleString();
                    clearInterval(interval);
                } else {
                    stat.textContent = Math.floor(current).toLocaleString();
                }
            }, 16);
        })(stat, target, step);
    }
}

// Check if stats section is in view
function checkStatsInView() {
    var statsSection = document.querySelector('.stats');
    if (!statsSection || statsAnimated) return;

    var rect = statsSection.getBoundingClientRect();
    var windowHeight = window.innerHeight;

    if (rect.top < windowHeight && rect.bottom > 0) {
        statsAnimated = true;
        animateStats();
    }
}

window.addEventListener('scroll', checkStatsInView);
window.addEventListener('load', checkStatsInView);


// ========================================
// Back to Top Button
// ========================================
var backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
});

if (backToTopBtn) {
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}


// ========================================
// Smooth Scroll for Anchor Links
// ========================================
var anchorLinks = document.querySelectorAll('a[href^="#"]');

for (var i = 0; i < anchorLinks.length; i++) {
    anchorLinks[i].addEventListener('click', function(e) {
        var href = this.getAttribute('href');
        
        if (href !== '#') {
            e.preventDefault();
            var target = document.querySelector(href);
            
            if (target) {
                var headerOffset = 80;
                var elementPosition = target.getBoundingClientRect().top;
                var offsetPosition = elementPosition + window.scrollY - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
}


// ========================================
// Form Input Validation Feedback
// ========================================
var formInputs = document.querySelectorAll('input, textarea, select');

for (var i = 0; i < formInputs.length; i++) {
    formInputs[i].addEventListener('blur', function() {
        if (this.value.trim() !== '' && this.checkValidity()) {
            this.style.borderColor = '#27ae60';
        } else if (this.value.trim() !== '' && !this.checkValidity()) {
            this.style.borderColor = '#e74c3c';
        }
    });

    formInputs[i].addEventListener('focus', function() {
        this.style.borderColor = '#2980b9';
    });
}


// ========================================
// Navbar Background Change on Scroll
// ========================================
var navbar = document.querySelector('.navbar');

window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(26, 82, 118, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(26, 82, 118, 0.1)';
    }
});
