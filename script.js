
const reveals = document.querySelectorAll('.reveal');

window.addEventListener('scroll', () => {
    for (let el of reveals) {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            el.classList.add('visible');
        }
    }
});
