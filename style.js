
const toggleBtn = document.querySelector(".toggle_btn");
const navbarMenu = document.querySelector('.dropdown-menu')
const mainContent = document.querySelector("body");
const menuLinks = document.querySelectorAll(".dropdown-menu a");
const overlay = document.querySelector(".dropdownmenu-overlay");


// Prevents the navbar click from closing anything
// nav.addEventListener('click', (e) => {
//   e.stopPropagation();
// })

toggleBtn.addEventListener('click', (e) => {
  navbarMenu.classList.toggle("active");
  overlay.classList.toggle("over");
  document.body.classList.toggle("no-scroll");
    e.stopPropagation();

    
  const isActive = navbarMenu.classList.contains("active");
  if (isActive) {
    toggleBtn.classList.add('active');
  } else {
    toggleBtn.classList.remove('active');
  }
});

navbarMenu.addEventListener("click", (e) => {
  e.stopPropagation();
});

mainContent.addEventListener("click", (e) => {
  if (navbarMenu.classList.contains("active")) {
    navbarMenu.classList.remove("active");
    toggleBtn.classList.remove('active');
    document.body.classList.remove("no-scroll");
  }
})


console.log(menuLinks);

menuLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navbarMenu.classList.remove("active");
    toggleBtn.classList.remove('active');
    overlay.classList.remove("over");
    document.body.classList.remove("no-scroll");
  });
});

toggleBtn.addEventListener("click", (e) => {
  navbarMenu.classList.add("over");
  overlay.classList.add("over");
});


overlay.addEventListener("click", () => {
  navbarMenu.classList.remove("over");
  overlay.classList.remove("over");
});


const nav = document.querySelector("nav");

// window.addEventListener("scroll", () => {
//   if (window.scrollY > 50) {
//     nav.classList.add("scrolled");
//   } else {
//     nav.classList.remove("scrolled");
//   }
// });


// navbar shows after scrolling 10px
// const logo = document.querySelector(".navbar .logo a");
// const toggle = document.querySelector(".navbar .toggle_btn");
// const actionBtn = document.querySelector(".action_btn");
// window.addEventListener("scroll", () => {
//   if (window.scrollY > 10) {
//     nav.classList.add("scrolled");
//     logo.classList.add("scrolled");
//     toggle.classList.add("scrolled");
//     actionBtn.classList.add("scrolled");
//   } else {
//     nav.classList.remove("scrolled");
//     logo.classList.remove("scrolled");
//     toggle.classList.remove("scrolled");
//     actionBtn.classList.remove("scrolled");
//   }
// });



