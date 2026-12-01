const splitContainer = document.getElementById('splitContainer');
const sideYin = document.getElementById('sideYin');
const sideYang = document.getElementById('sideYang');


sideYin.addEventListener('mouseenter', () => {
    splitContainer.classList.add('hover-yin');
    splitContainer.classList.remove('hover-yang');
});

sideYang.addEventListener('mouseenter', () => {
    splitContainer.classList.add('hover-yang');
    splitContainer.classList.remove('hover-yin');
});

splitContainer.addEventListener('mouseleave', () => {
    splitContainer.classList.remove('hover-yin', 'hover-yang');
});


const stormCanvas = document.getElementById('stormCanvas');
const sCtx = stormCanvas.getContext('2d');

function resizeCanvases() {
    stormCanvas.width = sideYin.offsetWidth;
    stormCanvas.height = sideYin.offsetHeight;
    brightCanvas.width = sideYang.offsetWidth;
    brightCanvas.height = sideYang.offsetHeight;
}

let drops = [];
for (let i = 0; i < 65; i++) {
    drops.push({
        x: Math.random() * 1000,
        y: Math.random() * 1000,
        length: Math.random() * 18 + 10,
        speed: Math.random() * 4 + 4
    });
}

let flashOpacity = 0;

function animateStorm() {
    sCtx.clearRect(0, 0, stormCanvas.width, stormCanvas.height);

    if (Math.random() < 0.008) {
        flashOpacity = 0.16;
    }
    if (flashOpacity > 0) {
        sCtx.fillStyle = `rgba(147, 197, 253, ${flashOpacity})`;
        sCtx.fillRect(0, 0, stormCanvas.width, stormCanvas.height);
        flashOpacity -= 0.015;
    }

    sCtx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
    sCtx.lineWidth = 1;
    drops.forEach(d => {
        sCtx.beginPath();
        sCtx.moveTo(d.x, d.y);
        sCtx.lineTo(d.x - 2, d.y + d.length);
        sCtx.stroke();

        d.y += d.speed;
        d.x -= 0.8;
        if (d.y > stormCanvas.height) {
            d.y = -20;
            d.x = Math.random() * stormCanvas.width;
        }
    });

    requestAnimationFrame(animateStorm);
}


const brightCanvas = document.getElementById('warmCanvas'); 
const bCtx = brightCanvas.getContext('2d');

let lightParticles = [];
for (let i = 0; i < 45; i++) {
    lightParticles.push({
        x: Math.random() * 1000,
        y: Math.random() * 1000,
        radius: Math.random() * 2.5 + 0.8,
        speedY: Math.random() * 0.8 + 0.3,
        alpha: Math.random() * 0.7 + 0.2
    });
}

function animateBrightSky() {
    bCtx.clearRect(0, 0, brightCanvas.width, brightCanvas.height);

    lightParticles.forEach(p => {
        bCtx.beginPath();
        bCtx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        
        bCtx.fillStyle = `rgba(0, 242, 254, ${p.alpha})`;
        bCtx.shadowBlur = 12;
        bCtx.shadowColor = '#00f2fe';
        bCtx.fill();
        bCtx.shadowBlur = 0; 

        p.y -= p.speedY;
        if (p.y < -10) {
            p.y = brightCanvas.height + 10;
            p.x = Math.random() * brightCanvas.width;
        }
    });

    requestAnimationFrame(animateBrightSky);
}

window.addEventListener('resize', resizeCanvases);
resizeCanvases();
animateStorm();
animateBrightSky();


const codPais = "591";
const numTelefono = "76482003"; 
const mensaje = encodeURIComponent("Hola, quisiera información sobre contrataciones");

const btnWhatsapp = document.getElementById("whatsappBtn");
if (btnWhatsapp) {
    btnWhatsapp.href = `https://wa.me/${codPais}${numTelefono}?text=${mensaje}`;
}


const mobileCanvas = document.getElementById('mobileLogoCanvas');
if (mobileCanvas) {
    const mCtx = mobileCanvas.getContext('2d');
    let mParticles = [];

    function resizeMobileCanvas() {
        mobileCanvas.width = mobileCanvas.parentElement.offsetWidth;
        mobileCanvas.height = mobileCanvas.parentElement.offsetHeight;
    }
    window.addEventListener('resize', resizeMobileCanvas);
    resizeMobileCanvas();

    for (let i = 0; i < 28; i++) {
        mParticles.push({
            x: Math.random() * mobileCanvas.width,
            y: Math.random() * mobileCanvas.height,
            radius: Math.random() * 2.2 + 0.8,
            speedY: Math.random() * 0.6 + 0.25,
            alpha: Math.random() * 0.6 + 0.2
        });
    }

    function animateMobileParticles() {
        mCtx.clearRect(0, 0, mobileCanvas.width, mobileCanvas.height);
        mParticles.forEach(p => {
            p.y -= p.speedY;
            if (p.y < 0) {
                p.y = mobileCanvas.height;
                p.x = Math.random() * mobileCanvas.width;
            }
            mCtx.beginPath();
            mCtx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            mCtx.fillStyle = `rgba(0, 242, 254, ${p.alpha})`;
            mCtx.shadowBlur = 8;
            mCtx.shadowColor = '#00f2fe';
            mCtx.fill();
        });
        requestAnimationFrame(animateMobileParticles);
    }
    animateMobileParticles();
}