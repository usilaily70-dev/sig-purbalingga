document.querySelectorAll('.info-box').forEach(box => {
    box.addEventListener('mouseenter', () => {
        box.style.boxShadow = '0 30px 60px rgba(14,165,233,0.3)';
    });

    box.addEventListener('mouseleave', () => {
        box.style.boxShadow = '0 10px 30px rgba(0,0,0,0.08)';
    });
});
