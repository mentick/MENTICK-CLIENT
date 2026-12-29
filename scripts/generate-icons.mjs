import { execSync } from 'node:child_process'
import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs'

const SVG_DIR = 'src/shared/assets/icons'
const ICON_DIR = 'src/shared/ui/icons'

const toComponentName = (fileName) =>
  `${fileName
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join('')}Icon`

// 1. 기존 아이콘 삭제
rmSync(ICON_DIR, { recursive: true, force: true })
mkdirSync(ICON_DIR, { recursive: true })

// 2. svg -> 컴포넌트 변환
const hasSvg = readdirSync(SVG_DIR).some((file) => file.endsWith('.svg'))

if (hasSvg) {
  execSync(
    `svgr --config-file svgr.config.mjs --filename-case kebab --no-index --out-dir ${ICON_DIR} ${SVG_DIR}`,
    { stdio: 'inherit' },
  )
}

// 3. index.ts 만들기
const fileNames = readdirSync(ICON_DIR)
  .filter((file) => file.endsWith('.tsx'))
  .map((file) => file.replace('.tsx', ''))
  .sort()

const exportLines = fileNames.map(
  (fileName) => `export { ${toComponentName(fileName)} } from "./${fileName}";`,
)

writeFileSync(`${ICON_DIR}/index.ts`, `${exportLines.join('\n')}\n`)

console.log(`✅ 아이콘 ${fileNames.length}개 생성 완료`)