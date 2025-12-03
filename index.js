 const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    const targetText = "FUNDAMENTALS of COMPUTING";   

    const element = document.getElementById("shuffleText");
   

    function shuffleText() {
      let iteration = 0;
      let interval = setInterval(() => {
        element.innerText = targetText
          .split("")
          .map((char, i) => {
            if (i < iteration) return targetText[i];
            return letters[Math.floor(Math.random() * letters.length)];
          })
          .join("");

        if (iteration >= targetText.length) {
          clearInterval(interval);
        }

        iteration += 1 / 2; // speed of revealing letters
    }, 25); // update speed
  }

  shuffleText();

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
