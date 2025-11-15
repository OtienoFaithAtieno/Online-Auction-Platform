//adds a confirmation checkbox before accepting the Terms & Conditions
document.addEventListener("DOMContentLoaded", function () {
    const acceptButton = document.querySelector("#accept-terms");
    const checkbox = document.querySelector("#terms-checkbox");

    acceptButton.addEventListener("click", function (event) {
        if (!checkbox.checked) {
            event.preventDefault();
            alert("You must accept the Terms & Conditions to continue.");
        }
    });

    console.log("Terms & Conditions script loaded successfully!");
});
