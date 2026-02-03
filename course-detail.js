/* COURSE DETAIL PAGE JAVASCRIPT */

document.addEventListener('DOMContentLoaded', function () {
    console.log('Course detail page loaded successfully!');
    initFaqAccordion();
    initNewsletterForm();
    initEnrollButton();
});


/* FAQ ACCORDION */

function initFaqAccordion() {
    var faqQuestions = document.querySelectorAll('.faq-question');

    for (var i = 0; i < faqQuestions.length; i++) {
        faqQuestions[i].addEventListener('click', function () {
            toggleFaq(this);
        });
    }

    console.log('FAQ accordion initialized');
}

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


/* NEWSLETTER FORM VALIDATION */

function initNewsletterForm() {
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

            if (email.indexOf('@') === -1) {
                alert('Please enter a valid email.');
                return;
            }

            alert('Subscribed successfully!');
            newsletterInput.value = '';
        });
    }
}


/* ENROLL BUTTON */

function initEnrollButton() {
    var enrollBtn = document.querySelector('.enroll-btn');

    if (enrollBtn) {
        enrollBtn.addEventListener('click', function (event) {
            event.preventDefault();
            alert('Thank you for your interest! Enrollment process will begin shortly.');
        });
    }
}
