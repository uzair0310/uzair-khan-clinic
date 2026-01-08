/**
 * HealthCare Clinic Website - JavaScript
 * Features: Hamburger Menu, Form Validation, Smooth Scrolling, Scroll Animations
 */

// ============================================
// DOM Elements
// ============================================

const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const navbar = document.getElementById('navbar');
const scrollTopBtn = document.getElementById('scrollTop');
const appointmentForm = document.getElementById('appointmentForm');
const contactForm = document.getElementById('contactForm');

// ============================================
// Hamburger Menu Toggle
// ============================================

function toggleMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Prevent body scroll when menu is open
    if (navMenu.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}

hamburger.addEventListener('click', toggleMenu);

// Close menu when clicking on a nav link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// ============================================
// Sticky Navbar on Scroll
// ============================================

function handleScroll() {
    if (window.scrollY > 100) {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
        navbar.style.padding = '0.5rem 0';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        navbar.style.padding = '1rem 0';
    }
    
    // Show/hide scroll to top button
    if (window.scrollY > 300) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
}

window.addEventListener('scroll', handleScroll);

// ============================================
// Smooth Scrolling for Anchor Links
// ============================================

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        
        // Only handle anchor links
        if (href.startsWith('#')) {
            e.preventDefault();
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ============================================
// Scroll to Top Button
// ============================================

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ============================================
// Scroll Animations
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe elements for scroll animations
function initScrollAnimations() {
    const animateElements = document.querySelectorAll('.service-card, .doctor-card, .stat-item, .contact-item, .about-text, .about-image');
    
    animateElements.forEach(el => {
        el.classList.add('fade-in-on-scroll');
        observer.observe(el);
    });
}

// Initialize scroll animations when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initScrollAnimations);
} else {
    initScrollAnimations();
}

// ============================================
// Form Validation Utilities
// ============================================

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Phone validation regex (supports various formats)
const phoneRegex = /^[\d\s\-\+\(\)]+$/;

function validateEmail(email) {
    return emailRegex.test(email.trim());
}

function validatePhone(phone) {
    const cleaned = phone.replace(/\D/g, ''); // Remove non-digits
    return cleaned.length >= 10 && phoneRegex.test(phone);
}

function validateName(name) {
    return name.trim().length >= 2;
}

function validateDate(date) {
    const selectedDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return selectedDate >= today;
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

function clearError(elementId) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }
}

function clearAllErrors(formId) {
    const form = document.getElementById(formId);
    if (form) {
        const errorElements = form.querySelectorAll('.error-message');
        errorElements.forEach(el => {
            el.textContent = '';
            el.style.display = 'none';
        });
    }
}

function showSuccessMessage(messageId, message) {
    const successElement = document.getElementById(messageId);
    if (successElement) {
        successElement.textContent = message;
        successElement.classList.add('show');
        
        // Scroll to success message
        successElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

// ============================================
// Appointment Form Validation and Submission
// ============================================

if (appointmentForm) {
    // Real-time validation
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const dateInput = document.getElementById('date');
    const departmentInput = document.getElementById('department');
    
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
    
    // Name validation
    nameInput.addEventListener('blur', () => {
        if (nameInput.value.trim() && !validateName(nameInput.value)) {
            showError('nameError', 'Name must be at least 2 characters long');
        } else {
            clearError('nameError');
        }
    });
    
    // Email validation
    emailInput.addEventListener('blur', () => {
        if (emailInput.value.trim() && !validateEmail(emailInput.value)) {
            showError('emailError', 'Please enter a valid email address');
        } else {
            clearError('emailError');
        }
    });
    
    // Phone validation
    phoneInput.addEventListener('blur', () => {
        if (phoneInput.value.trim() && !validatePhone(phoneInput.value)) {
            showError('phoneError', 'Please enter a valid phone number (at least 10 digits)');
        } else {
            clearError('phoneError');
        }
    });
    
    // Date validation
    dateInput.addEventListener('change', () => {
        if (dateInput.value && !validateDate(dateInput.value)) {
            showError('dateError', 'Please select a future date');
        } else {
            clearError('dateError');
        }
    });
    
    // Department validation
    departmentInput.addEventListener('change', () => {
        if (!departmentInput.value) {
            showError('departmentError', 'Please select a department');
        } else {
            clearError('departmentError');
        }
    });
    
    // Form submission
    appointmentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Clear previous errors and success message
        clearAllErrors('appointmentForm');
        const successMsg = document.getElementById('successMessage');
        if (successMsg) {
            successMsg.classList.remove('show');
        }
        
        let isValid = true;
        
        // Validate name
        if (!validateName(nameInput.value)) {
            showError('nameError', 'Name must be at least 2 characters long');
            isValid = false;
        }
        
        // Validate email
        if (!validateEmail(emailInput.value)) {
            showError('emailError', 'Please enter a valid email address');
            isValid = false;
        }
        
        // Validate phone
        if (!validatePhone(phoneInput.value)) {
            showError('phoneError', 'Please enter a valid phone number (at least 10 digits)');
            isValid = false;
        }
        
        // Validate date
        if (!dateInput.value || !validateDate(dateInput.value)) {
            showError('dateError', 'Please select a valid future date');
            isValid = false;
        }
        
        // Validate department
        if (!departmentInput.value) {
            showError('departmentError', 'Please select a department');
            isValid = false;
        }
        
        // If form is valid, show success message
        if (isValid) {
            showSuccessMessage('successMessage', '✓ Appointment booked successfully! We will contact you soon to confirm your appointment.');
            
            // Reset form
            appointmentForm.reset();
            
            // Clear errors after successful submission
            setTimeout(() => {
                clearAllErrors('appointmentForm');
            }, 3000);
        } else {
            // Scroll to first error
            const firstError = appointmentForm.querySelector('.error-message:not(:empty)');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        }
    });
}

// ============================================
// Contact Form Validation and Submission
// ============================================

if (contactForm) {
    const contactNameInput = document.getElementById('contactName');
    const contactEmailInput = document.getElementById('contactEmail');
    const contactSubjectInput = document.getElementById('contactSubject');
    const contactMessageInput = document.getElementById('contactMessage');
    
    // Name validation
    contactNameInput.addEventListener('blur', () => {
        if (contactNameInput.value.trim() && !validateName(contactNameInput.value)) {
            showError('contactNameError', 'Name must be at least 2 characters long');
        } else {
            clearError('contactNameError');
        }
    });
    
    // Email validation
    contactEmailInput.addEventListener('blur', () => {
        if (contactEmailInput.value.trim() && !validateEmail(contactEmailInput.value)) {
            showError('contactEmailError', 'Please enter a valid email address');
        } else {
            clearError('contactEmailError');
        }
    });
    
    // Subject validation
    contactSubjectInput.addEventListener('blur', () => {
        if (contactSubjectInput.value.trim().length < 3) {
            showError('contactSubjectError', 'Subject must be at least 3 characters long');
        } else {
            clearError('contactSubjectError');
        }
    });
    
    // Message validation
    contactMessageInput.addEventListener('blur', () => {
        if (contactMessageInput.value.trim().length < 10) {
            showError('contactMessageError', 'Message must be at least 10 characters long');
        } else {
            clearError('contactMessageError');
        }
    });
    
    // Form submission
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Clear previous errors and success message
        clearAllErrors('contactForm');
        const contactSuccessMsg = document.getElementById('contactSuccessMessage');
        if (contactSuccessMsg) {
            contactSuccessMsg.classList.remove('show');
        }
        
        let isValid = true;
        
        // Validate name
        if (!validateName(contactNameInput.value)) {
            showError('contactNameError', 'Name must be at least 2 characters long');
            isValid = false;
        }
        
        // Validate email
        if (!validateEmail(contactEmailInput.value)) {
            showError('contactEmailError', 'Please enter a valid email address');
            isValid = false;
        }
        
        // Validate subject
        if (contactSubjectInput.value.trim().length < 3) {
            showError('contactSubjectError', 'Subject must be at least 3 characters long');
            isValid = false;
        }
        
        // Validate message
        if (contactMessageInput.value.trim().length < 10) {
            showError('contactMessageError', 'Message must be at least 10 characters long');
            isValid = false;
        }
        
        // If form is valid, show success message
        if (isValid) {
            showSuccessMessage('contactSuccessMessage', '✓ Message sent successfully! We will get back to you as soon as possible.');
            
            // Reset form
            contactForm.reset();
            
            // Clear errors after successful submission
            setTimeout(() => {
                clearAllErrors('contactForm');
            }, 3000);
        } else {
            // Scroll to first error
            const firstError = contactForm.querySelector('.error-message:not(:empty)');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        }
    });
}

// ============================================
// Smooth Scroll for "Book Appointment" Button
// ============================================

const bookAppointmentBtn = document.querySelector('.hero .btn-primary');
if (bookAppointmentBtn) {
    bookAppointmentBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const appointmentSection = document.getElementById('appointment');
        if (appointmentSection) {
            const offsetTop = appointmentSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
}

// ============================================
// Initialize on Page Load
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Initial scroll position check
    handleScroll();
    
    // Initialize scroll animations
    initScrollAnimations();
    
    console.log('HealthCare Clinic Website - Initialized Successfully');
});

