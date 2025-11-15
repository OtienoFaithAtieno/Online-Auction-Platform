//Ensures bids are valid and greater than the current auction price.
document.addEventListener("DOMContentLoaded", function () {
    const bidForm = document.querySelector("#bid-form");

    if (bidForm) {
        bidForm.addEventListener("submit", function (event) {
            let bidAmount = parseFloat(document.querySelector("#bid-amount").value);
            let minBid = parseFloat(document.querySelector("#min-bid").dataset.min);

            if (isNaN(bidAmount) || bidAmount <= minBid) {
                alert("Bid amount must be higher than the current price.");
                event.preventDefault(); // Stop form submission
            }
        });
    }
});
