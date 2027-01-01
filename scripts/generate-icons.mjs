import { execSync } from 'node:child_process';
import { mkdirSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';

// SVG는 SVG_DIR 바로 아래에만 넣기 (하위 폴더는 index.ts에 등록되지 않음)
const SVG_DIR = 'src/shared/assets/icons';
const ICON_DIR = 'src/shared/ui/icons';
const TMP_DIR = `${ICON_DIR}.tmp`;

// 1. 임시 폴더 준비
rmSync(TMP_DIR, { recursive: true, force: true });
mkdirSync(TMP_DIR, { recursive: true });

// 2. svg -> 컴포넌트 변환
const hasSvg = readdirSync(SVG_DIR).some((file) => file.endsWith('.svg'));

if (hasSvg) {
  execSync(
    `svgr --config-file svgr.config.mjs --filename-case kebab --no-index --out-dir ${TMP_DIR} ${SVG_DIR}`,
    { stdio: 'inherit' },
  );
}

// 3. index.ts 만들기
const exportLines = readdirSync(TMP_DIR)
  .filter((file) => file.endsWith('.tsx'))
  .sort()
  .map((file) => {
    const fileName = file.replace('.tsx', '');
    const content = readFileSync(`${TMP_DIR}/${file}`, 'utf-8');
    const [, componentName] = content.match(/export const (\w+)/);

    return `export { ${componentName} } from './${fileName}';`;
  });

writeFileSync(`${TMP_DIR}/index.ts`, `${exportLines.join('\n')}\n`);

// 4. 모두 성공한 뒤에만 기존 폴더 교체
rmSync(ICON_DIR, { recursive: true, force: true });
renameSync(TMP_DIR, ICON_DIR);

console.log(`✅ 아이콘 ${exportLines.length}개 생성 완료`);
