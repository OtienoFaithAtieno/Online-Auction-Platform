//ensures that all fields are filled before submitting the sell item form.
document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector("form");

    form.addEventListener("submit", function (event) {
        const title = document.querySelector("input[name='title']").value.trim();
        const description = document.querySelector("textarea[name='description']").value.trim();
        const price = document.querySelector("input[name='starting_price']").value;
        const image = document.querySelector("input[name='image']").value;
        const endTime = document.querySelector("input[name='end_time']").value;

        if (!title || !description || !price || !image || !endTime) {
            event.preventDefault();
            alert("Please fill in all fields before listing the item.");
        }
    });

    console.log("Sell Item script loaded successfully!");
});
