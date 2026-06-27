// Обработка формы заявки
document.getElementById('orderForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Спасибо за заявку! Я свяжусь с вами в ближайшее время, чтобы обсудить ваш будущий сайт.');
    this.reset();
});

// Плавное сужение шапки при скролле
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.padding = '12px 8%';
        navbar.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
        navbar.style.backgroundColor = 'rgba(10, 15, 29, 0.95)';
    } else {
        navbar.style.padding = '20px 8%';
        navbar.style.boxShadow = 'none';
        navbar.style.backgroundColor = 'rgba(10, 15, 29, 0.8)';
    }
});