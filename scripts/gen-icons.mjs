// Generates PWA icons as SVG then saves as PNG-compatible SVG files
// Uses built-in Node.js only — no canvas/sharp needed
import { writeFileSync, mkdirSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const iconsDir = join(__dirname, '..', 'public', 'icons')
mkdirSync(iconsDir, { recursive: true })

function makeSVG(size) {
  const fontSize = Math.round(size * 0.45)
  const subSize = Math.round(size * 0.14)
  const padding = Math.round(size * 0.08)
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <defs>
    <radialGradient id="bg" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#131320"/>
      <stop offset="100%" stop-color="#0a0a0f"/>
    </radialGradient>
    <filter id="glow">
      <feGaussianBlur stdDeviation="${size * 0.025}" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>
  <rect width="${size}" height="${size}" rx="${size * 0.18}" fill="url(#bg)"/>
  <rect width="${size}" height="${size}" rx="${size * 0.18}" fill="none" stroke="#00d4ff" stroke-width="${size * 0.012}" opacity="0.3"/>
  <text
    x="50%" y="54%"
    font-family="'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif"
    font-size="${fontSize}"
    font-weight="700"
    fill="#00d4ff"
    text-anchor="middle"
    dominant-baseline="middle"
    filter="url(#glow)"
  >普</text>
  <text
    x="${size - padding}" y="${size - padding}"
    font-size="${subSize}"
    text-anchor="end"
    dominant-baseline="auto"
  >🐉</text>
  <text
    x="${padding}" y="${size - padding}"
    font-family="Arial, sans-serif"
    font-size="${Math.round(size * 0.095)}"
    font-weight="600"
    fill="#ffd700"
    dominant-baseline="auto"
    opacity="0.85"
  >tutor</text>
</svg>`
}

writeFileSync(join(iconsDir, 'icon-512.svg'), makeSVG(512))
writeFileSync(join(iconsDir, 'icon-192.svg'), makeSVG(192))

// Also write a simple PNG-like file using base64-encoded minimal PNG
// We'll use the SVG as the icon source (browsers support SVG icons in manifests)
console.log('Icons generated as SVG in public/icons/')
console.log('Updating manifest to use SVG icons...')
