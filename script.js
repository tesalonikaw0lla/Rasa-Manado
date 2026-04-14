document.addEventListener("DOMContentLoaded", function () {

    const sections = document.querySelectorAll(".scroll-section");

    function reveal() {
        const height = window.innerHeight;

        sections.forEach((section) => {
            const top = section.getBoundingClientRect().top;

            if (top < height - 100) {
                section.classList.add("show");
            }
        });
    }

    window.addEventListener("scroll", reveal);

    reveal();
});