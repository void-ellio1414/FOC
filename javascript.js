
var inputOneIsOn = false; 
var inputTwoIsOn = false;

// ---- TOGGLE IMAGE #1 ----
function toggleImage() {
    var img1 = "buttonoff.png";
    var img2 = "buttonon2.png";

    var imgElement = document.getElementById('toggleImage');

    // Use endsWith so comparison works
    imgElement.src = imgElement.src.endsWith("buttonoff.png") ? img2 : img1;
}


// ---- TOGGLE IMAGE #2 ----
function toggleImage2() {
    var img1 = "buttonoff.png";
    var img2 = "buttonon2.png";

    var imgElement = document.getElementById('toggleImage2');

    // Use endsWith so comparison works
    imgElement.src = imgElement.src.endsWith("buttonoff.png") ? img2 : img1;
}


// ---- INPUT ONE ----
function toggleInputOne() { 
    inputOneIsOn = !inputOneIsOn; 
    and(); // update AND gate automatically
} 


// ---- INPUT TWO ----
function toggleInputTwo() { 
    inputTwoIsOn = !inputTwoIsOn; 
    and(); // update AND gate automatically
} 


// ---- AND GATE ----
function and() {
    console.log('Input one is on: ', inputOneIsOn); 
    console.log('Input two is on: ', inputTwoIsOn); 

    let gate = document.getElementById('andGate');

    if (inputOneIsOn && inputTwoIsOn)
        gate.src = 'and2on.png';

    else if (!inputOneIsOn && inputTwoIsOn)
        gate.src = 'andoffon.PNG';

    else if (inputOneIsOn && !inputTwoIsOn)
        gate.src = 'andonoff.PNG';

    else
        gate.src = 'and2off.PNG';
}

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
