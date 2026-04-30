/*
@title: Interference Currents (Blot Safe)
@author: Jabez Rono
@snapshot: snapshot1.png
*/

// ----------------------------
// Canvas
// ----------------------------
const WIDTH = 150;
const HEIGHT = 150;
const STEP = 7;

// ----------------------------
// Palette
// ----------------------------
const COLORS = ["#1fadeb", "#75b3ff", "#fb9cf1", "#2be1f2"];

// ----------------------------
// Seed for generative variation
// ----------------------------
const seed = bt.randInRange(0, 1000);

// ----------------------------
// Interference field (scalar wave system)
// ----------------------------
function field(x, y) {
    const nx = x * 0.055;
    const ny = y * 0.055;

    const w1 = Math.sin(nx + seed);
    const w2 = Math.cos(ny - seed * 0.5);
    const w3 = Math.sin((nx + ny) * 0.65);

    return w1 + 0.85 * w2 + 0.6 * w3;
}

// ----------------------------
// Gradient → direction field
// ----------------------------
function angleAt(x, y) {
    const eps = 2;

    const dx =
        field(x + eps, y) -
        field(x - eps, y);

    const dy =
        field(x, y + eps) -
        field(x, y - eps);

    return Math.atan2(dy, dx);
}

// ----------------------------
// Curve tracer (no classes, Blot-safe)
// ----------------------------
function trace(x, y) {
    let path = [];
    let pos = { x: x, y: y };

    for (let i = 0; i < 75; i++) {
        const a = angleAt(pos.x, pos.y);

        pos.x += Math.cos(a) * 1.25;
        pos.y += Math.sin(a) * 1.25;

        path.push([pos.x, pos.y]);

        // bounds check
        if (
            pos.x < 0 || pos.x > WIDTH ||
            pos.y < 0 || pos.y > HEIGHT
        ) break;
    }

    if (path.length > 4) {
        const curve = bt.nurbs(path, {
            steps: 60,
            degree: 2
        });

        drawLines([curve], {
            width: 1,
            stroke: COLORS[
                Math.floor(bt.randInRange(0, COLORS.length))
            ]
        });
    }
}

// ----------------------------
// Field sampling (controlled density)
// ----------------------------
for (let x = 0; x < WIDTH; x += STEP) {
    for (let y = 0; y < HEIGHT; y += STEP) {

        // probabilistic seeding reduces overdraw
        if (bt.randInRange(0, 1) > 0.4) continue;

        trace(x, y);
    }
}