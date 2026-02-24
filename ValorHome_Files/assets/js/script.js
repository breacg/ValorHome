//Loading in Navbar and Footer components into pages
document.addEventListener("DOMContentLoaded", function () {
  let basePath = window.location.pathname.includes("/pages/") ? "../" : "";

  loadComponent(basePath + "../components/navbar.html", "header");
  loadComponent(basePath + "../components/footer.html", "footer");
});

function loadComponent(file, elementTag) {
  fetch(file)
    .then((response) => response.text())
    .then((data) => {
      document.querySelector(elementTag).innerHTML = data;
    })
    .catch((error) => console.error("Error loading component:", error));
}
//Index Events Carousel

let slideIndex = 1;

document.addEventListener("DOMContentLoaded", function () {
  let slides = document.getElementsByClassName("eventsSlides");
  let menuButton = document.querySelector(".menuButton .icon");
  let navLinks = document.querySelector(".nav-links");
  if (slides.length > 0) {
    showSlides(slideIndex);
  }
});

function plusSlides(n) {
  showSlides(slideIndex += n);
}

function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let slides = document.getElementsByClassName("eventsSlides");
  let dots = document.getElementsByClassName("dot");
  if (slides.length === 0 || dots.length === 0) return;

  if (n > slides.length) { slideIndex = 1 }
  if (n < 1) { slideIndex = slides.length }

  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  for (let i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }

  slides[slideIndex - 1].style.display = "block";
  dots[slideIndex - 1].className += " active";
}

//mobile nav function
function navToggle() {
  let navLinks = document.querySelector(".nav-links");
  if (navLinks) {
    navLinks.style.display = navLinks.style.display === "flex" ? "none" : "flex";
  }
}