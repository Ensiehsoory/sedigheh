document.addEventListener("DOMContentLoaded", function(){
    const loginForm = document.querySelector(".login-form");
    const signupForm = document.querySelector(".sign-up-form");
    const showSignup = document.querySelector(".show-signup");
    const showLogin = document.querySelector(".show-Login");

    showSignup.addEventListener("click", function(e){
        e.preventDefault();
        loginForm.classList.remove("active-form");
        signupForm.classList.add("active-form");
    });
    showLogin.addEventListener("click", function(e){
        e.preventDefault();
        loginForm.classList.add("active-form");
        signupForm.classList.remove("active-form");
    });
});