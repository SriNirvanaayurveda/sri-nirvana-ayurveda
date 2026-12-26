const elements = document.querySelectorAll(".fade-up");

window.addEventListener("scroll", () => {

    elements.forEach((element) => {

        const position = element.getBoundingClientRect().top;

        const screenHeight = window.innerHeight;

        if(position < screenHeight - 100){

            element.classList.add("show");

        }

    });

});
const counters = document.querySelectorAll(".counter");

const startCounters = () => {
    counters.forEach(counter => {
        const target = +counter.getAttribute("data-target");
        let count = 0;

        const updateCounter = () => {
            const increment = Math.ceil(target / 100);

            if (count < target) {
                count += increment;

                if (count > target) count = target;

                counter.innerText = count;
                setTimeout(updateCounter, 20);
            }
        };

        updateCounter();
    });
};

const statsSection = document.querySelector(".stats");

let started = false;

window.addEventListener("scroll", () => {

    if (!started) {

        const position = statsSection.getBoundingClientRect().top;

        if (position < window.innerHeight - 100) {

            startCounters();

            started = true;
        }
    }

});
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if(window.scrollY > 400){
        backToTop.classList.add("show");
    }else{
        backToTop.classList.remove("show");
    }

});