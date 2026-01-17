// Form Validation and Enhanced User Experience
document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('.contact1-form');
    const inputs = form.querySelectorAll('.input1');
    const radioButtons = form.querySelectorAll('input[type="radio"]');
    const submitButton = form.querySelector('button');
    
    // Add focus and blur events to inputs for animation
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('input-focused');
        });
        
        input.addEventListener('blur', function() {
            if (this.value.trim() !== '') {
                this.parentElement.classList.add('has-value');
            } else {
                this.parentElement.classList.remove('has-value');
            }
            this.parentElement.classList.remove('input-focused');
        });
    });
    
    // Add animation to radio buttons
    radioButtons.forEach(radio => {
        radio.addEventListener('change', function() {
            // Remove 'selected' class from all labels
            document.querySelectorAll('.radio-inline').forEach(label => {
                label.classList.remove('selected');
            });
            
            // Add 'selected' class to the parent of the checked radio
            if (this.checked) {
                this.closest('.radio-inline').classList.add('selected');
            }
        });
    });
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Remove previous validation messages
        document.querySelectorAll('.alert-validate').forEach(item => {
            item.classList.remove('alert-validate');
        });
        
        // Get input values
        const name = form.querySelector('input[name="name"]').value;
        const email = form.querySelector('input[name="email"]').value;
        const profession = form.querySelector('select[name="Profession"]').value;
        const experience = form.querySelector('input[name="experience"]:checked');
        const feedback = form.querySelector('textarea[name="Feedback"]').value;
        
        // Validate fields
        let isValid = true;
        
        if (name.trim() === "") {
            form.querySelector('input[name="name"]').parentElement.classList.add('alert-validate');
            isValid = false;
        }
        
        if (email.trim() === "" || !validateEmail(email)) {
            form.querySelector('input[name="email"]').parentElement.classList.add('alert-validate');
            isValid = false;
        }
        
        if (feedback.trim() === "") {
            form.querySelector('textarea[name="Feedback"]').parentElement.classList.add('alert-validate');
            isValid = false;
        }
        
        if (experience === null) {
            form.querySelector('.rating').classList.add('alert-validate');
            isValid = false;
        }
        
        if (isValid) {
            // Change button text to show loading
            const originalButtonText = submitButton.innerHTML;
            submitButton.innerHTML = '<span>Submitting... <i class="fa fa-spinner fa-spin"></i></span>';
            submitButton.disabled = true;
            
            // Simulate form submission (replace with actual API call)
            setTimeout(function() {
                // Hide form and show success message
                form.style.display = 'none';
                
                // Create success message container
                const successDiv = document.createElement('div');
                successDiv.className = 'form-success';
                successDiv.innerHTML = `
                    <div class="success-image">
                        <img src="image/feedback-success.jpg" alt="Feedback Successful" class="success-img">
                    </div>
                    <i class="fa fa-check-circle"></i>
                    <h3>Thank you for your feedback!</h3>
                    <p>We appreciate you taking the time to share your thoughts with us. Your feedback helps us improve our services.</p>
                    <a href="dashboard.html" class="return-link">Return to Dashboard <i class="fa fa-arrow-right"></i></a>
                `;
                
                form.parentElement.appendChild(successDiv);
                
                // Log form data (replace with actual API call)
                console.log({
                    name: name,
                    email: email,
                    profession: profession,
                    experience: experience ? experience.value : null,
                    feedback: feedback
                });
            }, 1500);
        }
    });
    
    // Email validation function
    function validateEmail(email) {
        const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }
    
    // Add bounce animation to feedback image
    const feedbackImage = document.querySelector('.contact1-pic img');
    if (feedbackImage) {
        // Add bounce animation class on hover
        feedbackImage.addEventListener('mouseover', function() {
            this.classList.add('bounce');
        });
        
        feedbackImage.addEventListener('animationend', function() {
            this.classList.remove('bounce');
        });
    }
});
