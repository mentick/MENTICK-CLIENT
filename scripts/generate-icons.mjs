import { execSync } from 'node:child_process'
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'

const SVG_DIR = 'src/shared/assets/icons'
const ICON_DIR = 'src/shared/ui/icons'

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
const exportLines = readdirSync(ICON_DIR)
.filter((file) => file.endsWith('.tsx'))
.sort()
.map((file) => {
  const fileName = file.replace('.tsx', '')
  const content = readFileSync(`${ICON_DIR}/${file}`, 'utf-8')
  const [, componentName] = content.match(/export const (\w+)/)
  
  return `export { ${componentName} } from "./${fileName}";`
})

writeFileSync(`${ICON_DIR}/index.ts`, `${exportLines.join('\n')}\n`)

console.log(`✅ 아이콘 ${exportLines.length}개 생성 완료`)