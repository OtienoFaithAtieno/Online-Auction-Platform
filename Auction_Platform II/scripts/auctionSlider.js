//Creates an auto-scrolling auction item slider, similar to eBay's homepage.
document.addEventListener("DOMContentLoaded", function () {
    let slideIndex = 0;
    showSlides();

    function showSlides() {
        let slides = document.querySelectorAll(".auction-slide");
        slides.forEach(slide => slide.style.display = "none");

        slideIndex++;
        if (slideIndex > slides.length) slideIndex = 1;
        
        slides[slideIndex - 1].style.display = "block";
        setTimeout(showSlides, 3000); // Change slide every 3 seconds
    }
});
