/***************************************************************
 * Aplicación: Tortuga Geométrica
 * Autor: Michell Ostria Martines
 * Carrera: Ingeniería en Sistemas Computacionales
 * Materia: Graficación por Computadora
 * Descripción:
 * Dibujo de una tortuga geométrica utilizando más de 30
 * figuras básicas de la API Canvas 2D.
 ****************************************************************/

window.addEventListener("load", init);

/**
 * Inicializa la aplicación y llama a las funciones de dibujo
 */
function init() {
    const canvas = document.getElementById("canvas");
    const ctx = canvas.getContext("2d");

    drawBackground(ctx);
    drawSeaweed(ctx);
    drawLegs(ctx);
    drawTail(ctx);
    drawHead(ctx);
    drawShell(ctx); // Dibujar el caparazón al final para que esté encima
}

/* ==============================
   FUNCIONES DE AYUDA (Helpers)
============================== */

/**
 * Dibuja un hexágono lleno
 * @param {CanvasRenderingContext2D} ctx - El contexto de dibujo
 * @param {number} x - Coordenada x del centro
 * @param {number} y - Coordenada y del centro
 * @param {number} radius - Radio del hexágono
 * @param {string} fillColor - Color de relleno
 */
function fillHexagon(ctx, x, y, radius, fillColor) {
    ctx.fillStyle = fillColor;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
        let angle = (i * Math.PI) / 3;
        let vx = x + radius * Math.cos(angle);
        let vy = y + radius * Math.sin(angle);
        if (i === 0) ctx.moveTo(vx, vy);
        else ctx.lineTo(vx, vy);
    }
    ctx.closePath();
    ctx.fill();
}

/**
 * Dibuja un hexágono con borde
 * @param {CanvasRenderingContext2D} ctx - El contexto de dibujo
 * @param {number} x - Coordenada x del centro
 * @param {number} y - Coordenada y del centro
 * @param {number} radius - Radio del hexágono
 * @param {string} strokeColor - Color del borde
 * @param {number} lineWidth - Ancho de línea
 */
function strokeHexagon(ctx, x, y, radius, strokeColor, lineWidth) {
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = lineWidth;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
        let angle = (i * Math.PI) / 3;
        let vx = x + radius * Math.cos(angle);
        let vy = y + radius * Math.sin(angle);
        if (i === 0) ctx.moveTo(vx, vy);
        else ctx.lineTo(vx, vy);
    }
    ctx.closePath();
    ctx.stroke();
}

/**
 * Dibuja un rectángulo con esquinas redondeadas lleno
 * @param {CanvasRenderingContext2D} ctx - El contexto de dibujo
 * @param {number} x - Coordenada x
 * @param {number} y - Coordenada y
 * @param {number} width - Ancho del rectángulo
 * @param {number} height - Alto del rectángulo
 * @param {number} radius - Radio de la esquina
 * @param {string} fillColor - Color de relleno
 */
function fillRoundedRect(ctx, x, y, width, height, radius, fillColor) {
    ctx.fillStyle = fillColor;
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.arcTo(x + width, y, x + width, y + height, radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.arcTo(x + width, y + height, x, y + height, radius);
    ctx.lineTo(x + radius, y + height);
    ctx.arcTo(x, y + height, x, y, radius);
    ctx.lineTo(x, y + radius);
    ctx.arcTo(x, y, x + radius, y, radius);
    ctx.closePath();
    ctx.fill();
}

/* ==============================
   FUNCIONES DE DIBUJO
============================== */

/* ==============================
   FONDO
============================== */
function drawBackground(ctx) {
    // Rectángulo de fondo principal azul
    ctx.fillStyle = "#4cc9f0";
    ctx.fillRect(0, 0, 600, 400);

    // Decoraciones de fondo (círculos y rectángulos dispersos)
    const backgroundItems = [
        // Círculos azules
        { type: "arc", x: 100, y: 300, r: 50, color: "#4361ee" },
        { type: "arc", x: 450, y: 50, r: 70, color: "#1e90ff" },
        // Rectángulos azules
        { type: "fillRect", x: 200, y: 150, w: 100, h: 50, color: "#000080" },
        { type: "fillRect", x: 500, y: 250, w: 60, h: 40, color: "#0000cd" },
        // Círculos verdes
        { type: "arc", x: 20, y: 20, r: 30, color: "#2d6a4f" },
        { type: "arc", x: 550, y: 350, r: 40, color: "#0a9396" }
    ];

    backgroundItems.forEach(item => {
        ctx.fillStyle = item.color;
        if (item.type === "arc") {
            ctx.beginPath();
            ctx.arc(item.x, item.y, item.r, 0, Math.PI * 2);
            ctx.fill();
        } else if (item.type === "fillRect") {
            ctx.fillRect(item.x, item.y, item.w, item.h);
        }
    });

    // Semicírculos amarillos laterales
    const semiCircleItems = [
        { type: "arc", x: -20, y: 150, r: 80, sAngle: -Math.PI/2, eAngle: Math.PI/2, color: "#ffd700" },
        { type: "arc", x: 620, y: 200, r: 70, sAngle: Math.PI/2, eAngle: -Math.PI/2, color: "#ffd700" }
    ];

    semiCircleItems.forEach(item => {
        ctx.fillStyle = item.color;
        ctx.beginPath();
        ctx.arc(item.x, item.y, item.r, item.sAngle, item.eAngle);
        ctx.closePath();
        ctx.fill();
    });
}

/* ==============================
   ALGAS (PRIMER PLANO)
============================== */
function drawSeaweed(ctx) {
    // Algas en la parte inferior formadas por rectángulos
    const seaweedPositions = [
        { x: 20, color: "#2d6a4f", h: 250 },
        { x: 50, color: "#40916c", h: 180 },
        { x: 80, color: "#1b4332", h: 220 },
        { x: 520, color: "#1b4332", h: 260 },
        { x: 550, color: "#2d6a4f", h: 200 },
        { x: 580, color: "#40916c", h: 230 }
    ];

    seaweedPositions.forEach(alg => {
        ctx.fillStyle = alg.color;
        // Dibujamos el alga como una serie de bloques rectangulares para darle ese aspecto geométrico
        for (let i = 0; i < alg.h / 15; i++) {
            ctx.fillRect(alg.x, 400 - (i * 15), 15, 12);
        }
    });
}

/* ==============================
   PATAS
============================== */
function drawLegs(ctx) {
    const legColor = "#d2b48c"; // Color marrón claro
    const innerColor = "#8b4513"; // Marrón oscuro
    const legRadius = 5;

    // Coordenadas de las patas
    const legs = [
        { x: 190, y: 130, w: 70, h: 60 }, // Delantera izquierda
        { x: 350, y: 130, w: 70, h: 60 }, // Delantera derecha
        { x: 200, y: 310, w: 60, h: 50 }, // Trasera izquierda
        { x: 350, y: 310, w: 60, h: 50 }  // Trasera derecha
    ];

    legs.forEach(leg => {
        fillRoundedRect(ctx, leg.x, leg.y, leg.w, leg.h, legRadius, legColor);
        
        // Detalles oscuros internos de las patas
        fillRoundedRect(ctx, leg.x + leg.w * 0.2, leg.y + leg.h * 0.2, leg.w * 0.6, leg.h * 0.6, legRadius, innerColor);
        
        // Círculos oscuros dentro de los detalles
        ctx.fillStyle = "#a0522d";
        ctx.beginPath();
        ctx.arc(leg.x + leg.w / 2, leg.y + leg.h / 2, Math.min(leg.w, leg.h) * 0.2, 0, Math.PI * 2);
        ctx.fill();

        // Pequeños semicírculos amarillos en la parte superior/inferior de las patas
        ctx.fillStyle = "#ffd700";
        ctx.beginPath();
        if (leg.y < 200) {
            ctx.arc(leg.x + leg.w / 2, leg.y, 15, 0, Math.PI); // Delanteras
        } else {
            ctx.arc(leg.x + leg.w / 2, leg.y + leg.h, 15, Math.PI, 0); // Traseras
        }
        ctx.closePath();
        ctx.fill();
    });
}

/* ==============================
   COLA
============================== */
function drawTail(ctx) {
    const tailColor = "#ffd700"; // Color dorado para la base
    const tipColor = "#0a9396"; // Color turquesa para la punta

    // Base dorada triangular
    ctx.fillStyle = tailColor;
    ctx.beginPath();
    ctx.moveTo(170, 200);
    ctx.lineTo(120, 180);
    ctx.lineTo(120, 220);
    ctx.closePath();
    ctx.fill();

    // Punta turquesa triangular
    ctx.fillStyle = tipColor;
    ctx.beginPath();
    ctx.moveTo(120, 180);
    ctx.lineTo(80, 200);
    ctx.lineTo(120, 220);
    ctx.closePath();
    ctx.fill();
}

/* ==============================
   CABEZA
============================== */
function drawHead(ctx) {
    const headColor = "#ffd700"; // Color dorado
    const eyeWhite = "#fff";
    const pupilColor = "#8b4513";
    const mouthColor = "#8b4513";

    // Forma elíptica de la cabeza
    ctx.fillStyle = headColor;
    ctx.beginPath();
    ctx.ellipse(500, 200, 70, 50, 0, 0, Math.PI * 2);
    ctx.fill();

    // Semicírculos/bloques dorados detrás de la cabeza
    ctx.fillStyle = "#daa520";
    ctx.beginPath();
    ctx.arc(440, 200, 50, -Math.PI/2, Math.PI/2);
    ctx.closePath();
    ctx.fill();

    // Ojos (Círculos)
    const eyes = [
        { x: 480, y: 180, r: 12 },
        { x: 520, y: 180, r: 12 }
    ];

    eyes.forEach(eye => {
        // Blanco del ojo
        ctx.fillStyle = eyeWhite;
        ctx.beginPath();
        ctx.arc(eye.x, eye.y, eye.r, 0, Math.PI * 2);
        ctx.fill();
        // Pupila
        ctx.fillStyle = pupilColor;
        ctx.beginPath();
        ctx.arc(eye.x, eye.y, eye.r * 0.5, 0, Math.PI * 2);
        ctx.fill();
    });

    // Sonrisa (Arco/Curva)
    ctx.beginPath();
    ctx.arc(500, 215, 25, 0, Math.PI); // Solo el arco inferior
    ctx.lineWidth = 4;
    ctx.strokeStyle = mouthColor;
    ctx.stroke();
}

/* ==============================
   CAPARAZÓN
============================== */
function drawShell(ctx) {
    // Definimos el centro y radio base para el caparazón
    const shellCenterX = 300;
    const shellCenterY = 200;
    const shellRadius = 140;

    // 1. Dibujar el borde oscuro exterior del caparazón
    strokeHexagon(ctx, shellCenterX, shellCenterY, shellRadius, "#1b4332", 10);

    // 2. Dibujar el patrón interno de hexágonos
    // He diseñado una cuadrícula para que encaje como en la imagen
    const innerRadius = 35;
    const horizontalSpacing = innerRadius * 1.5;
    const verticalSpacing = innerRadius * Math.sqrt(3) / 2;
    const colorLight = "#74c69d";
    const colorDark = "#2d6a4f";
    const centralPatternColor = "#8b4513";
    const centralCircleColor = "#ffd700";

    // Definimos las posiciones de los hexágonos internos
    const innerHexagons = [];
    const rows = 5;
    const cols = 5;

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            let offset_x = c * horizontalSpacing;
            let offset_y = r * (verticalSpacing * 2);
            if (c % 2 === 1) offset_y += verticalSpacing; // Desplazar columnas impares

            // Centramos el patrón
            let x = shellCenterX - (horizontalSpacing * cols / 2) + offset_x + horizontalSpacing / 2;
            let y = shellCenterY - (verticalSpacing * 2 * rows / 2) + offset_y + verticalSpacing * 2;

            // Comprobamos si el hexágono está dentro del caparazón principal
            let dx = x - shellCenterX;
            let dy = y - shellCenterY;
            if (Math.sqrt(dx*dx + dy*dy) < shellRadius - innerRadius * 0.3) {
                innerHexagons.push({x, y});
            }
        }
    }

    // Dibujamos los hexágonos internos con sus patrones
    innerHexagons.forEach((hex, index) => {
        // Hexágono base (alternando colores claros y oscuros)
        const baseColor = (index % 2 === 0) ? colorDark : colorLight;
        fillHexagon(ctx, hex.x, hex.y, innerRadius, baseColor);

        // Triángulos/cuadrados en los vértices del hexágono para el patrón geométrico
        ctx.fillStyle = (baseColor === colorDark) ? "#8b4513" : "#d2b48c"; // Alternar color del patrón
        for(let i = 0; i < 6; i++) {
            let angle = (i * Math.PI) / 3;
            ctx.beginPath();
            ctx.moveTo(hex.x, hex.y);
            let vx1 = hex.x + innerRadius * Math.cos(angle);
            let vy1 = hex.y + innerRadius * Math.sin(angle);
            ctx.lineTo(vx1, vy1);
            let angle2 = ((i + 1) % 6 * Math.PI) / 3;
            let vx2 = hex.x + innerRadius * Math.cos(angle2);
            let vy2 = hex.y + innerRadius * Math.sin(angle2);
            ctx.lineTo(vx2, vy2);
            ctx.closePath();
            if (i % 2 === 0) ctx.fill(); // Rellenamos solo la mitad para crear el efecto
        }

        // Círculo central oscuro en cada hexágono interno
        ctx.fillStyle = (index % 2 === 0) ? "#a0522d" : "#556b2f"; // Variar el tono de marrón/verde
        ctx.beginPath();
        ctx.arc(hex.x, hex.y, innerRadius * 0.4, 0, Math.PI * 2);
        ctx.fill();
    });

    // 3. Dibujar el hexágono central destacado
    fillHexagon(ctx, shellCenterX, shellCenterY, innerRadius, centralPatternColor);
    
    // Triángulos internos del hexágono central
    ctx.fillStyle = colorLight;
    for(let i = 0; i < 6; i++) {
        let angle = (i * Math.PI) / 3;
        ctx.beginPath();
        ctx.moveTo(shellCenterX, shellCenterY);
        let vx1 = shellCenterX + innerRadius * Math.cos(angle);
        let vy1 = shellCenterY + innerRadius * Math.sin(angle);
        ctx.lineTo(vx1, vy1);
        let angle2 = ((i + 1) % 6 * Math.PI) / 3;
        let vx2 = shellCenterX + innerRadius * Math.cos(angle2);
        let vy2 = shellCenterY + innerRadius * Math.sin(angle2);
        ctx.lineTo(vx2, vy2);
        ctx.closePath();
        if (i % 2 === 0) ctx.fill();
    }

    // 4. Círculo amarillo central del caparazón
    ctx.fillStyle = centralCircleColor;
    ctx.beginPath();
    ctx.arc(shellCenterX, shellCenterY, innerRadius * 0.5, 0, Math.PI * 2);
    ctx.fill();
}