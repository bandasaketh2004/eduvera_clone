/* TEACHER PAGE JAVASCRIPT */

document.addEventListener('DOMContentLoaded', function () {
    console.log('Teacher page loaded successfully!');
    renderTeacherCards();
    initNewsletterForm();
});


/* TEACHER DATA */

var teachersData = [
    {
        id: 1,
        name: "Rosalie Derry",
        role: "Professor",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=350&fit=crop",
        social: {
            facebook: "#",
            twitter: "#",
            linkedin: "#"
        }
    },
    {
        id: 2,
        name: "Isabel Sanchez",
        role: "Instructor",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=350&fit=crop",
        social: {
            facebook: "#",
            twitter: "#",
            linkedin: "#"
        }
    },
    {
        id: 3,
        name: "Vikki Eltman",
        role: "Professor",
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=350&fit=crop",
        social: {
            facebook: "#",
            twitter: "#",
            linkedin: "#"
        }
    },
    {
        id: 4,
        name: "Claudine Avalo",
        role: "Instructor",
        image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=300&h=350&fit=crop",
        social: {
            facebook: "#",
            twitter: "#",
            linkedin: "#"
        }
    },
    {
        id: 5,
        name: "Aldren Olazo",
        role: "Professor",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=350&fit=crop",
        social: {
            facebook: "#",
            twitter: "#",
            linkedin: "#"
        }
    },
    {
        id: 6,
        name: "Carla Rodriguez",
        role: "Associate",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=350&fit=crop",
        social: {
            facebook: "#",
            twitter: "#",
            linkedin: "#"
        }
    },
    {
        id: 7,
        name: "Ethan Tada",
        role: "Professor",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=350&fit=crop",
        social: {
            facebook: "#",
            twitter: "#",
            linkedin: "#"
        }
    },
    {
        id: 8,
        name: "Fernando Maslow",
        role: "Instructor",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=350&fit=crop",
        social: {
            facebook: "#",
            twitter: "#",
            linkedin: "#"
        }
    }
];


/* RENDER TEACHER CARDS */

function renderTeacherCards() {
    var container = document.getElementById('teacherCardsContainer');

    if (!container) {
        console.error('Teacher cards container not found!');
        return;
    }

    var cardsHTML = teachersData.map(function (teacher) {
        return createTeacherCard(teacher);
    }).join('');

    container.innerHTML = cardsHTML;

    console.log('Rendered ' + teachersData.length + ' teacher cards');
}


/* CREATE TEACHER CARD */

function createTeacherCard(teacher) {
    var cardHTML =
        '<div class="teacher-card" data-id="' + teacher.id + '">' +
        '<div class="teacher-image">' +
        '<img src="' + teacher.image + '" alt="' + teacher.name + '">' +
        '</div>' +
        '<div class="teacher-info">' +
        '<h3 class="teacher-name">' + teacher.name + '</h3>' +
        '<p class="teacher-role">' + teacher.role + '</p>' +
        '<div class="teacher-social">' +
        '<a href="' + teacher.social.facebook + '" class="teacher-social-icon">f</a>' +
        '<a href="' + teacher.social.twitter + '" class="teacher-social-icon">𝕏</a>' +
        '<a href="' + teacher.social.linkedin + '" class="teacher-social-icon">in</a>' +
        '</div>' +
        '</div>' +
        '</div>';

    return cardHTML;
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


/* UTILITY FUNCTIONS */

function addTeacher(teacherData) {
    teachersData.push(teacherData);
    renderTeacherCards();
}

function removeTeacher(teacherId) {
    teachersData = teachersData.filter(function (teacher) {
        return teacher.id !== teacherId;
    });
    renderTeacherCards();
}

function getTeacherById(teacherId) {
    return teachersData.find(function (teacher) {
        return teacher.id === teacherId;
    });
}
