  document.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', function (e) {
        // only animate for internal pages
        if (this.href.includes(window.location.origin)) {
            e.preventDefault(); // stop instant navigation
            document.body.classList.add('fade-out');

            setTimeout(() => {
                window.location.href = this.href; // load page after animation
            }, 500); // match CSS time
        }
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const currentPage = window.location.pathname.split("/").pop(); // get current file name

    document.querySelectorAll("nav a").forEach(link => {
        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.classList.add("active"); // add active class
        } else {
            link.classList.remove("active"); // remove if not current page
        }
    });
});
