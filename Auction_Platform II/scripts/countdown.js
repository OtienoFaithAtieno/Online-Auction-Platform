
//Displays a live countdown timer for each auction
document.addEventListener("DOMContentLoaded", function () {
    const countdownElements = document.querySelectorAll(".countdown");

    function updateCountdown() {
        countdownElements.forEach(el => {
            let endTime = new Date(el.dataset.end).getTime();
            let now = new Date().getTime();
            let timeLeft = endTime - now;

            if (timeLeft > 0) {
                let days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
                let hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                let minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
                let seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

                el.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
            } else {
                el.innerHTML = "Auction Ended";
            }
        });

        setTimeout(updateCountdown, 1000);
    }

    updateCountdown();
});
