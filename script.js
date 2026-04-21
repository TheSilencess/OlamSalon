// Efecto de cambio de color en el navbar al hacer scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = '#fff';
        navbar.style.padding = '10px 10%';
    } else {
        navbar.style.background = '#fff';
        navbar.style.padding = '20px 10%';
    }
});

console.log("¡Bienvenidos a Olam Beauty Salon!");