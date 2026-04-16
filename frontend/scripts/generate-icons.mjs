/**
 * Gera ícones PNG para PWA a partir do icon.svg.
 * Requer: npm install --save-dev sharp
 *
 * Uso:
 *   node scripts/generate-icons.mjs
 */
import { readFileSync, mkdirSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const publicDir = join(__dirname, '..', 'public')
const iconsDir = join(publicDir, 'icons')
const svgPath = join(iconsDir, 'icon.svg')

const SIZES = [192, 512]

async function generateIcons() {
  let sharp
  try {
    sharp = (await import('sharp')).default
  } catch {
    console.error(
      '❌ Pacote "sharp" não encontrado.\n' +
      '   Execute: npm install --save-dev sharp\n' +
      '   Depois: node scripts/generate-icons.mjs'
    )
    process.exit(1)
  }

  mkdirSync(iconsDir, { recursive: true })
  const svgBuffer = readFileSync(svgPath)

  for (const size of SIZES) {
    const outputPath = join(iconsDir, `icon-${size}.png`)
    await sharp(svgBuffer)
      .resize(size, size)
      .png()
      .toFile(outputPath)
    console.log(`✅ Gerado: public/icons/icon-${size}.png`)
  }

  // Gera também o apple-touch-icon (180x180)
  const applePath = join(publicDir, 'apple-touch-icon.png')
  await sharp(svgBuffer)
    .resize(180, 180)
    .png()
    .toFile(applePath)
  console.log('✅ Gerado: public/apple-touch-icon.png')

  console.log('\n🎉 Ícones PWA gerados com sucesso.')
}

generateIcons()
