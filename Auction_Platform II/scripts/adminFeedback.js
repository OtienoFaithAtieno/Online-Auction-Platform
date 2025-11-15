//filters user feedback based on keywords
document.addEventListener("DOMContentLoaded", function () {
    const searchInput = document.querySelector("#search-feedback");
    const feedbackRows = document.querySelectorAll("table tbody tr");

    searchInput.addEventListener("keyup", function () {
        const filter = searchInput.value.toLowerCase();
        feedbackRows.forEach(row => {
            const message = row.cells[1].textContent.toLowerCase();
            if (message.includes(filter)) {
                row.style.display = "";
            } else {
                row.style.display = "none";
            }
        });
    });

    console.log("Admin Feedback script loaded successfully!");
});
