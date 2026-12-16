const btnNao = document.getElementById('btnnao');
if (btnNao) {
    const rectOriginal = btnNao.getBoundingClientRect();

    btnNao.addEventListener("mouseover", function () {
        const maxLeft = Math.max(window.innerWidth - rectOriginal.width, 0);
        const maxTop = Math.max(window.innerHeight - rectOriginal.height, 0);
        const targetLeft = Math.random() * maxLeft;
        const targetTop = Math.random() * maxTop;
        const dx = targetLeft - rectOriginal.left;
        const dy = targetTop - rectOriginal.top;
        this.style.transform = `translate(${dx}px, ${dy}px)`;
    });
}

function moverNao() {
    var btnNao = document.getElementById("btnNao");
    btnNao.style.position = "absolute";
    btnNao.style.left = Math.random() * (window.innerWidth - btnNao.offsetWidth) + "px";
    btnNao.style.top = Math.random() * (window.innerHeight - btnNao.offsetHeight) + "px";
}

function startConfetti() {
    const confettiContainer = document.getElementById('confetti-container');
    const colors = ['#FF69B4', '#cc00ff', '#7a4100', '#ff0000', '#FF4500'];
    const confettiCount = 100;

    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.animationDuration = Math.random() * 3 + 2 + 's';
        confetti.style.opacity = Math.random();
        confetti.style.transform = `rotate(${Math.random() * 360}deg)`; // Corrigido
        confettiContainer.appendChild(confetti);
    }
}

function startHearts() {
    console.log(`fodase`)
    const heartsContainer = document.getElementById('hearts-container');
    const heartCount = 100;

    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = Math.random() * 3 + 2 + 's';
        heart.style.opacity = Math.random();
        heart.style.transform = `rotate(${Math.random() * 360}deg)`; // Corrigido
        heartsContainer.appendChild(heart);
    }
}
