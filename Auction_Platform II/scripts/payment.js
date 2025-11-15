
//Validates card number, expiry date, and CVV before payment processing
document.addEventListener("DOMContentLoaded", function () {
    const paymentForm = document.querySelector("#payment-form");

    if (paymentForm) {
        paymentForm.addEventListener("submit", function (event) {
            let cardNumber = document.querySelector("#card-number").value;
            let expiryDate = document.querySelector("#expiry-date").value;
            let cvv = document.querySelector("#cvv").value;

            if (cardNumber.length < 16 || expiryDate === "" || cvv.length < 3) {
                alert("Please enter valid payment details.");
                event.preventDefault();
            } else {
                alert("Payment processed successfully!");
            }
        });
    }
});
