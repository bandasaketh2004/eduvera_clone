/* EDUVERA WEBSITE JAVASCRIPT */

document.addEventListener('DOMContentLoaded', function () {
    console.log('Eduvera website loaded successfully!');
    initFormValidation();
});


/* FORM VALIDATION */

function initFormValidation() {
    var ctaButton = document.querySelector('.cta-button');
    var ctaInput = document.querySelector('.cta-input');

    if (ctaButton && ctaInput) {
        ctaButton.addEventListener('click', function (event) {
            event.preventDefault();

            var email = ctaInput.value.trim();

            if (email === '') {
                alert('Please enter your email address.');
                return;
            }

            if (email.indexOf('@') === -1) {
                alert('Please enter a valid email.');
                return;
            }

            alert('Thank you for subscribing!');
            ctaInput.value = '';
        });
    }

    var newsletterBtn = document.querySelector('.newsletter-btn');
    var newsletterInput = document.querySelector('.newsletter-input');

    if (newsletterBtn && newsletterInput) {
        newsletterBtn.addEventListener('click', function (event) {
            event.preventDefault();

            var email = newsletterInput.value.trim();

            if (email === '') {
                alert('Please enter your email.');
                return;
            }

            alert('Subscribed successfully!');
            newsletterInput.value = '';
        });
    }
}


/* FAQ ACCORDION */

function toggleFaq(element) {
    var faqItem = element.parentElement;
    var isActive = faqItem.classList.contains('active');

    var allFaqItems = document.querySelectorAll('.faq-item');
    for (var i = 0; i < allFaqItems.length; i++) {
        allFaqItems[i].classList.remove('active');
    }

    if (!isActive) {
        faqItem.classList.add('active');
    }
}
