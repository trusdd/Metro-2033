function createNoise() {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '9998';
    canvas.style.opacity = '0.2';
    
    let frameCount = 0;
    function drawNoise() {
        frameCount++;
        if (frameCount % 3 !== 0) {
            requestAnimationFrame(drawNoise);
            return;
        }
        
        const imageData = ctx.createImageData(canvas.width, canvas.height);
        const data = imageData.data;
        
        for (let i = 0; i < data.length; i += 8) {
            if (Math.random() > 0.75) {
                const x = (i / 4) % canvas.width;
                if (x < canvas.width * 0.2 || x > canvas.width * 0.8) {
                    const colorType = Math.random();
                    if (colorType < 0.33) {
                        data[i] = Math.random() * 200;
                        data[i + 1] = Math.random() * 50;
                        data[i + 2] = Math.random() * 50;
                    } else if (colorType < 0.66) {
                        data[i] = Math.random() * 50;
                        data[i + 1] = Math.random() * 200;
                        data[i + 2] = Math.random() * 50;
                    } else {
                        data[i] = Math.random() * 50;
                        data[i + 1] = Math.random() * 50;
                        data[i + 2] = Math.random() * 200;
                    }
                    data[i + 3] = Math.random() * 100 + 50;
                }
            }
        }
        
        ctx.putImageData(imageData, 0, 0);
        requestAnimationFrame(drawNoise);
    }
    
    document.body.appendChild(canvas);
    drawNoise();
}

function createGlow() {
    const glow = document.createElement('div');
    glow.style.position = 'fixed';
    glow.style.top = '0';
    glow.style.left = '0';
    glow.style.width = '100%';
    glow.style.height = '100%';
    glow.style.background = 'radial-gradient(ellipse at 30% 50%, rgba(255, 100, 100, 0.15) 0%, transparent 50%), radial-gradient(ellipse at 70% 50%, rgba(100, 100, 255, 0.15) 0%, transparent 50%)';
    glow.style.pointerEvents = 'none';
    glow.style.zIndex = '9997';
    glow.style.mixBlendMode = 'screen';
    
    let opacity = 0.15;
    let increasing = true;
    
    function pulseGlow() {
        if (increasing) {
            opacity += 0.003;
            if (opacity >= 0.3) increasing = false;
        } else {
            opacity -= 0.003;
            if (opacity <= 0.15) increasing = true;
        }
        glow.style.opacity = opacity;
        requestAnimationFrame(pulseGlow);
    }
    
    document.body.appendChild(glow);
    pulseGlow();
}

function createSideInterference() {
    const leftInterference = document.createElement('div');
    leftInterference.style.position = 'fixed';
    leftInterference.style.top = '0';
    leftInterference.style.left = '0';
    leftInterference.style.width = '15%';
    leftInterference.style.height = '100%';
    leftInterference.style.background = 'repeating-linear-gradient(90deg, rgba(255, 0, 0, 0.1) 0px, rgba(0, 255, 0, 0.1) 10px, rgba(0, 0, 255, 0.1) 20px, transparent 30px)';
    leftInterference.style.pointerEvents = 'none';
    leftInterference.style.zIndex = '9996';
    leftInterference.style.opacity = '0.4';
    leftInterference.style.mixBlendMode = 'overlay';
    
    const rightInterference = document.createElement('div');
    rightInterference.style.position = 'fixed';
    rightInterference.style.top = '0';
    rightInterference.style.right = '0';
    rightInterference.style.width = '15%';
    rightInterference.style.height = '100%';
    rightInterference.style.background = 'repeating-linear-gradient(270deg, rgba(255, 0, 0, 0.1) 0px, rgba(0, 255, 0, 0.1) 10px, rgba(0, 0, 255, 0.1) 20px, transparent 30px)';
    rightInterference.style.pointerEvents = 'none';
    rightInterference.style.zIndex = '9996';
    rightInterference.style.opacity = '0.4';
    rightInterference.style.mixBlendMode = 'overlay';
    
    let offset = 0;
    function moveInterference() {
        offset += 0.5;
        leftInterference.style.backgroundPosition = offset + 'px 0';
        rightInterference.style.backgroundPosition = offset + 'px 0';
        requestAnimationFrame(moveInterference);
    }
    
    document.body.appendChild(leftInterference);
    document.body.appendChild(rightInterference);
    moveInterference();
}

function createRandomGlitch() {
    let glitchActive = false;
    
    function triggerGlitch() {
        if (glitchActive) return;
        
        const rand = Math.random();
        if (rand > 0.05) {
            setTimeout(triggerGlitch, 1000);
            return;
        }
        
        glitchActive = true;
        
        const glitchType = Math.floor(Math.random() * 5);
        
        switch(glitchType) {
            case 0:
                document.body.style.transform = 'skewX(5deg)';
                document.body.style.filter = 'hue-rotate(90deg)';
                break;
            case 1:
                document.body.style.transform = 'skewY(3deg) scale(1.02)';
                document.body.style.filter = 'invert(0.1)';
                break;
            case 2:
                document.body.style.transform = 'translateX(10px) skewX(-3deg)';
                document.body.style.filter = 'contrast(2)';
                break;
            case 3:
                document.body.style.transform = 'scale(1.01) rotate(1deg)';
                document.body.style.filter = 'brightness(1.3) saturate(2)';
                break;
            case 4:
                document.body.style.transform = 'translateY(-5px) skewX(4deg)';
                document.body.style.filter = 'blur(1px)';
                break;
        }
        
        document.body.style.transition = 'all 0.05s';
        
        setTimeout(() => {
            document.body.style.transform = '';
            document.body.style.filter = '';
            document.body.style.transition = '';
            
            glitchActive = false;
            setTimeout(triggerGlitch, 2000);
        }, 150);
    }
    
    triggerGlitch();
}

function createColorShift() {
    let shiftActive = false;
    
    function triggerShift() {
        if (shiftActive) return;
        
        const rand = Math.random();
        if (rand > 0.03) {
            setTimeout(triggerShift, 1500);
            return;
        }
        
        shiftActive = true;
        
        const redGlow = document.createElement('div');
        const blueGlow = document.createElement('div');
        
        redGlow.style.position = 'fixed';
        redGlow.style.top = '0';
        redGlow.style.left = '0';
        redGlow.style.width = '100%';
        redGlow.style.height = '100%';
        redGlow.style.backgroundColor = 'rgba(255, 0, 0, 0.2)';
        redGlow.style.pointerEvents = 'none';
        redGlow.style.zIndex = '10000';
        redGlow.style.mixBlendMode = 'screen';
        
        blueGlow.style.position = 'fixed';
        blueGlow.style.top = '0';
        blueGlow.style.left = '0';
        blueGlow.style.width = '100%';
        blueGlow.style.height = '100%';
        blueGlow.style.backgroundColor = 'rgba(0, 0, 255, 0.2)';
        blueGlow.style.pointerEvents = 'none';
        blueGlow.style.zIndex = '10001';
        blueGlow.style.mixBlendMode = 'screen';
        
        document.body.appendChild(redGlow);
        
        setTimeout(() => {
            redGlow.remove();
            document.body.appendChild(blueGlow);
        }, 50);
        
        setTimeout(() => {
            blueGlow.remove();
            shiftActive = false;
            setTimeout(triggerShift, 3000);
        }, 100);
    }
    
    triggerShift();
}

function createCornerGlitchBars() {
    function randomGlitchBars() {
        const rand = Math.random();
        if (rand < 0.06) {
            const side = Math.random();
            const bar = document.createElement('div');
            bar.style.position = 'fixed';
            bar.style.pointerEvents = 'none';
            bar.style.zIndex = '9993';
            bar.style.mixBlendMode = 'screen';
            
            if (side < 0.3) {
                bar.style.top = '0';
                bar.style.left = Math.random() * 70 + '%';
                bar.style.width = Math.random() * 20 + 10 + 'px';
                bar.style.height = '100%';
            } else if (side < 0.6) {
                bar.style.bottom = '0';
                bar.style.left = Math.random() * 70 + '%';
                bar.style.width = Math.random() * 20 + 10 + 'px';
                bar.style.height = '100%';
            } else if (side < 0.8) {
                bar.style.left = '0';
                bar.style.top = Math.random() * 70 + '%';
                bar.style.width = '100%';
                bar.style.height = Math.random() * 20 + 10 + 'px';
            } else {
                bar.style.right = '0';
                bar.style.top = Math.random() * 70 + '%';
                bar.style.width = '100%';
                bar.style.height = Math.random() * 20 + 10 + 'px';
            }
            
            const colorRand = Math.random();
            if (colorRand < 0.33) {
                bar.style.background = 'rgba(255, 50, 50, ' + (Math.random() * 0.4 + 0.2) + ')';
            } else if (colorRand < 0.66) {
                bar.style.background = 'rgba(50, 255, 50, ' + (Math.random() * 0.4 + 0.2) + ')';
            } else {
                bar.style.background = 'rgba(50, 50, 255, ' + (Math.random() * 0.4 + 0.2) + ')';
            }
            
            document.body.appendChild(bar);
            
            setTimeout(() => {
                bar.remove();
            }, 120);
        }
        setTimeout(randomGlitchBars, 150);
    }
    
    randomGlitchBars();
}

function createGhosts() {
    const ghosts = [
        { text: 'ПОМОГИ...', x: 20, y: 30, chance: 0.01 },
        { text: 'НЕ ВЕРЬ ИМ', x: 60, y: 70, chance: 0.008 },
        { text: 'ВЫХОД', x: 80, y: 20, chance: 0.007 },
        { text: 'ЭКСПЕРИМЕНТ № 114-Д', x: 30, y: 60, chance: 0.005 },
        { text: 'МЕРТВЫ', x: 70, y: 40, chance: 0.006 },
        { text: 'ОНИ СЛЕДЯТ', x: 40, y: 80, chance: 0.005 },
        { text: 'НЕ ОТКРЫВАЙ', x: 50, y: 50, chance: 0.004 },
        { text: 'Д-6', x: 10, y: 90, chance: 0.01 },
        { text: 'ПРОЕКТ "ТЬМА"', x: 85, y: 15, chance: 0.003 },
        { text: 'АРТЕМ?', x: 45, y: 25, chance: 0.004 },
        { text: 'МЕЛЬНИК...', x: 65, y: 75, chance: 0.003 },
        { text: 'РАДИАЦИЯ', x: 25, y: 45, chance: 0.005 }
    ];
    
    let lastGhostTime = 0;
    
    function createGhostText() {
        const now = Date.now();
        if (now - lastGhostTime < 3000) return;
        
        const rand = Math.random();
        let selectedGhost = null;
        
        for (const ghost of ghosts) {
            if (rand < ghost.chance) {
                selectedGhost = ghost;
                break;
            }
        }
        
        if (!selectedGhost) return;
        
        lastGhostTime = now;
        
        const ghostElement = document.createElement('div');
        ghostElement.style.position = 'fixed';
        ghostElement.style.left = selectedGhost.x + '%';
        ghostElement.style.top = selectedGhost.y + '%';
        ghostElement.style.color = 'rgba(255, 50, 50, 0.3)';
        ghostElement.style.fontFamily = 'Special Elite, monospace';
        ghostElement.style.fontSize = '2.5rem';
        ghostElement.style.textTransform = 'uppercase';
        ghostElement.style.pointerEvents = 'none';
        ghostElement.style.zIndex = '9995';
        ghostElement.style.textShadow = '0 0 10px rgba(255,0,0,0.3)';
        ghostElement.style.transform = 'rotate(' + (Math.random() * 10 - 5) + 'deg)';
        ghostElement.style.opacity = '0';
        ghostElement.style.transition = 'opacity 0.5s';
        ghostElement.style.whiteSpace = 'nowrap';
        ghostElement.textContent = selectedGhost.text;
        
        document.body.appendChild(ghostElement);
        
        setTimeout(() => {
            ghostElement.style.opacity = '0.3';
        }, 50);
        
        setTimeout(() => {
            ghostElement.style.opacity = '0';
            setTimeout(() => {
                ghostElement.remove();
            }, 500);
        }, 800);
    }
    
    function createGhostSilhouette() {
        const rand = Math.random();
        if (rand > 0.003) return;
        
        const silhouette = document.createElement('div');
        silhouette.style.position = 'fixed';
        silhouette.style.left = Math.random() * 80 + 10 + '%';
        silhouette.style.top = Math.random() * 80 + 10 + '%';
        silhouette.style.width = '60px';
        silhouette.style.height = '120px';
        silhouette.style.background = 'rgba(30, 30, 30, 0.2)';
        silhouette.style.borderRadius = '50% 50% 0 0';
        silhouette.style.pointerEvents = 'none';
        silhouette.style.zIndex = '9994';
        silhouette.style.filter = 'blur(3px)';
        silhouette.style.transform = 'translate(-50%, -50%)';
        silhouette.style.boxShadow = '0 0 20px rgba(255,0,0,0.2)';
        silhouette.style.opacity = '0';
        silhouette.style.transition = 'opacity 0.5s';
        
        document.body.appendChild(silhouette);
        
        setTimeout(() => {
            silhouette.style.opacity = '0.2';
        }, 50);
        
        setTimeout(() => {
            silhouette.style.opacity = '0';
            setTimeout(() => {
                silhouette.remove();
            }, 500);
        }, 600);
    }
    
    function createGhostNumbers() {
        const rand = Math.random();
        if (rand > 0.002) return;
        
        const numbers = document.createElement('div');
        numbers.style.position = 'fixed';
        numbers.style.top = Math.random() * 100 + '%';
        numbers.style.left = Math.random() * 100 + '%';
        numbers.style.color = 'rgba(100, 255, 100, 0.2)';
        numbers.style.fontFamily = 'VT323, monospace';
        numbers.style.fontSize = '1.2rem';
        numbers.style.pointerEvents = 'none';
        numbers.style.zIndex = '9994';
        numbers.style.opacity = '0';
        numbers.style.transition = 'opacity 0.3s';
        
        let numStr = '';
        for (let i = 0; i < 20; i++) {
            numStr += Math.floor(Math.random() * 10);
            if (i % 5 === 4) numStr += ' ';
        }
        numbers.textContent = numStr;
        
        document.body.appendChild(numbers);
        
        setTimeout(() => {
            numbers.style.opacity = '0.15';
        }, 50);
        
        setTimeout(() => {
            numbers.style.opacity = '0';
            setTimeout(() => {
                numbers.remove();
            }, 300);
        }, 400);
    }
    
    function createGhostEyes() {
        const rand = Math.random();
        if (rand > 0.001) return;
        
        const eyes = document.createElement('div');
        eyes.style.position = 'fixed';
        eyes.style.top = Math.random() * 60 + 20 + '%';
        eyes.style.left = Math.random() * 60 + 20 + '%';
        eyes.style.width = '40px';
        eyes.style.height = '20px';
        eyes.style.display = 'flex';
        eyes.style.justifyContent = 'space-between';
        eyes.style.pointerEvents = 'none';
        eyes.style.zIndex = '9994';
        eyes.style.opacity = '0';
        eyes.style.transition = 'opacity 0.3s';
        
        const leftEye = document.createElement('div');
        leftEye.style.width = '15px';
        leftEye.style.height = '15px';
        leftEye.style.backgroundColor = 'rgba(255, 0, 0, 0.2)';
        leftEye.style.borderRadius = '50%';
        leftEye.style.boxShadow = '0 0 10px rgba(255,0,0,0.3)';
        
        const rightEye = document.createElement('div');
        rightEye.style.width = '15px';
        rightEye.style.height = '15px';
        rightEye.style.backgroundColor = 'rgba(255, 0, 0, 0.2)';
        rightEye.style.borderRadius = '50%';
        rightEye.style.boxShadow = '0 0 10px rgba(255,0,0,0.3)';
        
        eyes.appendChild(leftEye);
        eyes.appendChild(rightEye);
        
        document.body.appendChild(eyes);
        
        setTimeout(() => {
            eyes.style.opacity = '0.2';
        }, 50);
        
        setTimeout(() => {
            eyes.style.opacity = '0';
            setTimeout(() => {
                eyes.remove();
            }, 300);
        }, 300);
    }
    
    setInterval(() => {
        createGhostText();
    }, 2000);
    
    setInterval(() => {
        createGhostSilhouette();
    }, 3000);
    
    setInterval(() => {
        createGhostNumbers();
    }, 4000);
    
    setInterval(() => {
        createGhostEyes();
    }, 5000);
}

window.addEventListener('load', function() {
    createNoise();
    createGlow();
    createSideInterference();
    createRandomGlitch();
    createColorShift();
    createCornerGlitchBars();
    createGhosts();
});

window.addEventListener('resize', function() {
    const canvases = document.querySelectorAll('canvas');
    canvases.forEach(canvas => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
});