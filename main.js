const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i")

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");

    const isOpen = navLinks.classList.contains('open');
    menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-3-line");
});

navLinks.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtnIcon.setAttribute("class", "ri-menu-3-line");
});

const scrollRevealOption = {
    distance: "50px",
    origin: "bottom",
    duration: 1000,
};

ScrollReveal().reveal(".header_container h1",{
    ...scrollRevealOption,
});
ScrollReveal().reveal(".header_content .section_description",{
    ...scrollRevealOption,
    delay: 500,
});
ScrollReveal().reveal(".header_btns",{
    ...scrollRevealOption,
    delay: 1000,
});

ScrollReveal().reveal(".hotel_card",{
    ...scrollRevealOption,
   interval:500,
});

ScrollReveal().reveal(".steps_card",{
    ...scrollRevealOption,
   interval:500,
});

const inspiration = document.querySelector(".inspiration_wrapper");
if(inspiration) {
const inspirationImages = Array.from(inspiration.children);

inspirationImages.forEach((item) => {
    const duplicateNode = item.cloneNode(true);
    duplicateNode.setAttribute("aria-hidden", true);
    inspiration.appendChild(duplicateNode);
});
}

ScrollReveal().reveal(".property_card",{
    ...scrollRevealOption,
   interval:500,
});

ScrollReveal().reveal(".trip_card",{
    ...scrollRevealOption,
   interval:500,
});






