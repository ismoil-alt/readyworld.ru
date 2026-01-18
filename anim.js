const blocks = document.querySelectorAll('.block');

blocks.forEach((b, i) => {
    b.style.animationDelay = `${i * 0.8}s`;
});