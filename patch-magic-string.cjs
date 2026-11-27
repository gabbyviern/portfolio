const fs = require('fs');
const path = require('path');

try {
  const magicDir = path.join(__dirname, 'node_modules', 'magic-string');
  const mjsPath = path.join(magicDir, 'dist', 'index.mjs');
  const cjsPath = path.join(magicDir, 'dist', 'index.cjs');
  const pkgPath = path.join(magicDir, 'package.json');

  if (fs.existsSync(mjsPath)) {
    const mjs = fs.readFileSync(mjsPath, 'utf8');
    let cjs = mjs.replace(
      'import { encode, encodeRangeMappings } from "@jridgewell/sourcemap-codec";',
      'const { encode, encodeRangeMappings } = require("@jridgewell/sourcemap-codec");'
    );
    cjs = cjs.replace(
      'export { Bundle, MagicString, MagicString as default, MagicStringError, SourceMap };',
      `MagicString.default = MagicString;
MagicString.Bundle = Bundle;
MagicString.MagicString = MagicString;
MagicString.MagicStringError = MagicStringError;
MagicString.SourceMap = SourceMap;
module.exports = MagicString;`
    );
    fs.writeFileSync(cjsPath, cjs, 'utf8');

    const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
    pkg.main = './dist/index.cjs';
    pkg.exports = {
      '.': {
        require: './dist/index.cjs',
        import: './dist/index.mjs',
      },
      './package.json': './package.json',
    };
    fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2), 'utf8');
  }
} catch (e) {
  // Gracefully continue
}
