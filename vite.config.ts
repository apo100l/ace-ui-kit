import { resolve } from 'node:path';
import { defineConfig } from 'vite';

// Two library builds:
//   default      -> dist/ace-ui-kit.js + dist/ace-ui-kit.css (the kit itself)
//   --mode compat -> dist/ace-compat.css (styles legacy Ace/Bootstrap 3 markup with kit tokens)
export default defineConfig(({ mode }) => {
  const compat = mode === 'compat';
  return {
    root: compat ? undefined : 'demo',
    publicDir: false,
    build: {
      outDir: resolve(__dirname, 'dist'),
      emptyOutDir: !compat,
      sourcemap: true,
      cssCodeSplit: false,
      lib: compat
        ? { entry: resolve(__dirname, 'src/compat.ts'), formats: ['es'], fileName: () => 'ace-compat.js', cssFileName: 'ace-compat' }
        : { entry: resolve(__dirname, 'src/index.ts'), formats: ['es'], fileName: () => 'ace-ui-kit.js', cssFileName: 'ace-ui-kit' }
    }
  };
});
