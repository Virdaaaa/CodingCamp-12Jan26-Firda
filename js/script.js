// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Welcome Speech Function
function displayWelcomeMessage() {
    const name = document.getElementById('name').value.trim();
    
    if (name) {
        const welcomeText = document.querySelector('.welcome-text');
        welcomeText.textContent = `Hi ${name}, Welcome To Website`;
    }
}

// Form Validation Function
function validateForm() {
    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Get error message elements
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const phoneError = document.getElementById('phoneError');
    const messageError = document.getElementById('messageError');
    
    // Clear previous error messages
    nameError.textContent = '';
    emailError.textContent = '';
    phoneError.textContent = '';
    messageError.textContent = '';
    
    let isValid = true;
    
    // Validate Name
    if (name === '') {
        nameError.textContent = 'Name is required';
        isValid = false;
    } else if (name.length < 3) {
        nameError.textContent = 'Name must be at least 3 characters';
        isValid = false;
    } else if (!/^[a-zA-Z\s]+$/.test(name)) {
        nameError.textContent = 'Name can only contain letters and spaces';
        isValid = false;
    }
    
    // Validate Email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === '') {
        emailError.textContent = 'Email is required';
        isValid = false;
    } else if (!emailPattern.test(email)) {
        emailError.textContent = 'Please enter a valid email address';
        isValid = false;
    }
    
    // Validate Phone Number
    const phonePattern = /^[0-9+\-\s()]+$/;
    if (phone === '') {
        phoneError.textContent = 'Phone number is required';
        isValid = false;
    } else if (!phonePattern.test(phone)) {
        phoneError.textContent = 'Please enter a valid phone number';
        isValid = false;
    } else if (phone.replace(/[^0-9]/g, '').length < 10) {
        phoneError.textContent = 'Phone number must be at least 10 digits';
        isValid = false;
    }
    
    // Validate Message
    if (message === '') {
        messageError.textContent = 'Message is required';
        isValid = false;
    } else if (message.length < 10) {
        messageError.textContent = 'Message must be at least 10 characters';
        isValid = false;
    }
    
    // If all validations pass
    if (isValid) {
        // Display success message
        alert(`Form submitted successfully!\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nMessage: ${message}`);
        
        // Update welcome message with user's name
        displayWelcomeMessage();
        
        // Clear form
        document.getElementById('name').value = '';
        document.getElementById('email').value = '';
        document.getElementById('phone').value = '';
        document.getElementById('message').value = '';
        
        // Scroll to top
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    } else {
        // Scroll to first error
        const firstError = document.querySelector('.error-message:not(:empty)');
        if (firstError) {
            firstError.closest('.form-group').scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
        }
    }
}

// Real-time validation on input
document.getElementById('name').addEventListener('input', function() {
    const nameError = document.getElementById('nameError');
    const value = this.value.trim();
    
    if (value === '') {
        nameError.textContent = '';
    } else if (value.length < 3) {
        nameError.textContent = 'Name must be at least 3 characters';
    } else if (!/^[a-zA-Z\s]+$/.test(value)) {
        nameError.textContent = 'Name can only contain letters and spaces';
    } else {
        nameError.textContent = '';
    }
});

document.getElementById('email').addEventListener('input', function() {
    const emailError = document.getElementById('emailError');
    const value = this.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (value === '') {
        emailError.textContent = '';
    } else if (!emailPattern.test(value)) {
        emailError.textContent = 'Please enter a valid email address';
    } else {
        emailError.textContent = '';
    }
});

document.getElementById('phone').addEventListener('input', function() {
    const phoneError = document.getElementById('phoneError');
    const value = this.value.trim();
    const phonePattern = /^[0-9+\-\s()]+$/;
    
    if (value === '') {
        phoneError.textContent = '';
    } else if (!phonePattern.test(value)) {
        phoneError.textContent = 'Please enter a valid phone number';
    } else if (value.replace(/[^0-9]/g, '').length < 10) {
        phoneError.textContent = 'Phone number must be at least 10 digits';
    } else {
        phoneError.textContent = '';
    }
});

document.getElementById('message').addEventListener('input', function() {
    const messageError = document.getElementById('messageError');
    const value = this.value.trim();
    
    if (value === '') {
        messageError.textContent = '';
    } else if (value.length < 10) {
        messageError.textContent = 'Message must be at least 10 characters';
    } else {
        messageError.textContent = '';
    }
});

// Active Navigation Link on Scroll
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.style.opacity = '0.8';
        if (link.getAttribute('href').slice(1) === current) {
            link.style.opacity = '1';
            link.style.textDecoration = 'underline';
        } else {
            link.style.textDecoration = 'none';
        }
    });
});

// Add loading animation
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s';
        document.body.style.opacity = '1';
    }, 100);
});