function toggleMenu() {
  document.getElementById("nav").classList.toggle("active");
}
const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", () => {
  alert("Welcome To Learning Platform!");
});

function startNow(){

  alert("Welcome to Tutorials Freak!");

}
/* COURSE BUTTONS */

document.querySelectorAll(".course-container button")
.forEach((btn) => {

  btn.addEventListener("click", () => {

    btn.innerText = "Starting Soon ";

    setTimeout(() => {
      btn.innerText = "Get Started →";
    }, 2000);

  });

});
// // FLOAT EFFECT DELAY



// const icons = document.querySelectorAll(".icon");

// icons.forEach((icon, index) => {

//   icon.style.animationDelay = `${index * 0.2}s`;

// });
// mobile cover
function sendLink(){

  let number = document.getElementById("mobileNumber").value;

  if(number === ""){

    alert("Please enter mobile number");

  }
  else{

    alert("Download link sent to " + number);

  }
}


const button = document.querySelector(".start-btn");

button.addEventListener("mouseenter", () => {
  button.style.transform = "translateY(-3px)";
});

button.addEventListener("mouseleave", () => {
  button.style.transform = "translateY(0px)";
});
// footer


const socialIcons = document.querySelectorAll(".footer-right a");

socialIcons.forEach((icon) => {

  icon.addEventListener("mouseenter", () => {
    icon.style.transform = "translateY(-5px)";
  });

  icon.addEventListener("mouseleave", () => {
    icon.style.transform = "translateY(0px)";
  });

});