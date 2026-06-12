const { createCanvas } = require('canvas');
const fs = require('fs');
const path = require('path');

const SIZE = 1024;
const canvas = createCanvas(SIZE, SIZE);
const ctx = canvas.getContext('2d');

const grad = ctx.createLinearGradient(0, 0, SIZE, SIZE);
grad.addColorStop(0, '#804A8A');
grad.addColorStop(0.45, '#3A0353');
grad.addColorStop(0.75, '#7A3500');
grad.addColorStop(1, '#F59E51');

const r = 220;
ctx.beginPath();
ctx.moveTo(r, 0);
ctx.lineTo(SIZE - r, 0);
ctx.quadraticCurveTo(SIZE, 0, SIZE, r);
ctx.lineTo(SIZE, SIZE - r);
ctx.quadraticCurveTo(SIZE, SIZE, SIZE - r, SIZE);
ctx.lineTo(r, SIZE);
ctx.quadraticCurveTo(0, SIZE, 0, SIZE - r);
ctx.lineTo(0, r);
ctx.quadraticCurveTo(0, 0, r, 0);
ctx.closePath();
ctx.clip();

ctx.fillStyle = grad;
ctx.fillRect(0, 0, SIZE, SIZE);

ctx.fillStyle = '#000000';
ctx.font = 'bold 148px Arial Black, sans-serif';
ctx.textAlign = 'center';
ctx.textBaseline = 'middle';
ctx.fillText('IMPOSTER', SIZE / 2, SIZE / 2);

const outPath = path.join(__dirname, '../assets/icon.png');
const stream = canvas.createPNGStream();
const out = fs.createWriteStream(outPath);
stream.pipe(out);
out.on('finish', () => {
  fs.copyFileSync(outPath, path.join(__dirname, '../assets/adaptive-icon.png'));
  console.log('Icon generated at assets/icon.png');
});
