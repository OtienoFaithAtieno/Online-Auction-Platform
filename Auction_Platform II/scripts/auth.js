//links to login and signup pages for authentication or handling validation
document.addEventListener("DOMContentLoaded", function () {
    const loginForm = document.querySelector("form");
    
    if (loginForm) {
        loginForm.addEventListener("submit", function (event) {
            let email = document.querySelector("input[name='email']").value.trim();
            let password = document.querySelector("input[name='password']").value.trim();
            
            if (email === "" || password === "") {
                alert("Please fill in all fields.");
                event.preventDefault(); // Stop form submission
            }
        });
    }
});
