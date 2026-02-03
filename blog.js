/* BLOG PAGE JAVASCRIPT */

document.addEventListener('DOMContentLoaded', function () {
    console.log('Blog page loaded successfully!');
    renderBlogCards();
});


/* BLOG DATA */

var blogData = [
    {
        id: 1,
        title: "Developing Critical Thinking Skills in Students",
        image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=400",
        link: "single-post.html"
    },
    {
        id: 2,
        title: "Trends Shaping the Future of Education",
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400",
        link: "single-post.html"
    },
    {
        id: 3,
        title: "Effective Strategies for Online Learning Success",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400",
        link: "single-post.html"
    },
    {
        id: 4,
        title: "The Role of Parents in Student Education",
        image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400",
        link: "single-post.html"
    },
    {
        id: 5,
        title: "Preparing Students for Future Careers",
        image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=400",
        link: "single-post.html"
    },
    {
        id: 6,
        title: "Building Inclusive Educational Environments",
        image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400",
        link: "single-post.html"
    }
];


/* RENDER BLOG CARDS */

function renderBlogCards() {
    var container = document.getElementById('blogCardsContainer');

    if (!container) {
        console.error('Blog cards container not found!');
        return;
    }

    var cardsHTML = blogData.map(function (blog) {
        return createBlogCard(blog);
    }).join('');

    container.innerHTML = cardsHTML;

    console.log('Rendered ' + blogData.length + ' blog cards using map()');
}


/* CREATE BLOG CARD */

function createBlogCard(blog) {
    var cardHTML =
        '<div class="blog-card" data-id="' + blog.id + '">' +
        '<div class="blog-card-image">' +
        '<img src="' + blog.image + '" alt="' + blog.title + '">' +
        '<div class="blog-card-content">' +
        '<h3 class="blog-card-title">' + blog.title + '</h3>' +
        '<a href="' + blog.link + '" class="blog-read-more">READ MORE</a>' +
        '</div>' +
        '</div>' +
        '</div>';

    return cardHTML;
}


/* UTILITY FUNCTIONS */

function addBlogPost(newPost) {
    blogData.push(newPost);
    renderBlogCards();
}

function removeBlogPost(blogId) {
    blogData = blogData.filter(function (blog) {
        return blog.id !== blogId;
    });
    renderBlogCards();
}

function getBlogPostById(blogId) {
    return blogData.find(function (blog) {
        return blog.id === blogId;
    });
}
