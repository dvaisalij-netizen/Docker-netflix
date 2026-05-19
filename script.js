// Netflix Clone JavaScript

// Sign In Button Action
const signInBtn = document.querySelector(".signin-btn");

signInBtn.addEventListener("click", () => {
  alert("Sign In feature coming soon!");
});

// Get Started Button Action
const getStartedBtn = document.querySelector(".email-form button");

getStartedBtn.addEventListener("click", () => {

  const emailInput = document.querySelector(".email-form input");

  if(emailInput.value === ""){
    alert("Please enter your email!");
  }
  else{
    alert("Welcome to Netflix Clone, " + emailInput.value);
  }

});

// Movie Card Hover Effect
const movieCards = document.querySelectorAll(".movie-card");

movieCards.forEach((card) => {

  card.addEventListener("mouseenter", () => {
    card.style.transform = "scale(1.1)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "scale(1)";
  });

});

// Console Message
console.log("Netflix Clone Loaded Successfully!");
