const menuIcon = document.getElementById('menuIcon');
const navbar = document.getElementById('navbar');

menuIcon.onclick = () => {
    navbar.classList.toggle('active');
};

// Link click cheythaal menu close aavan
window.onscroll = () => {
    navbar.classList.remove('active');
};