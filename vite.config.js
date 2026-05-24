import { defineConfig } from 'vite';
import pug from 'pug';
import path from 'path';
import { resolve } from 'path';

// 自訂 Pug 插件：在 Vite 掃描 script 入口之前先編譯 <pug src="..."> 標籤
function vitePugCompile() {
  const pugTagRe = /<pug\s+src="([^"]+)"\s*\/?>\s*(<\/pug>)?/gi;
  return {
    name: 'vite-pug-compile',
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        return html.replace(pugTagRe, (_, src) => {
          const dir = path.dirname(ctx.filename);
          const pugFile = path.resolve(dir, src);
          try {
            return pug.renderFile(pugFile, { pretty: true, basedir: dir });
          } catch (err) {
            console.error(`\n[pug] Error in ${pugFile}:\n`, err.message);
            return `<!-- Pug compile error: ${src} -->`;
          }
        });
      },
    },
    // HMR：.pug 變更時重新載入頁面
    handleHotUpdate({ file, server }) {
      if (file.endsWith('.pug')) {
        server.ws.send({ type: 'full-reload' });
      }
    },
  };
}

const __dirname = new URL('.', import.meta.url).pathname;

const pages = {
  index:  resolve(__dirname, 'src/index.html'),
  case01: resolve(__dirname, 'src/case01.html'),
  case02: resolve(__dirname, 'src/case02.html'),
  case03: resolve(__dirname, 'src/case03.html'),
  case04: resolve(__dirname, 'src/case04.html'),
  case05: resolve(__dirname, 'src/case05.html'),
  case06: resolve(__dirname, 'src/case06.html'),
  case07: resolve(__dirname, 'src/case07.html'),
  case08: resolve(__dirname, 'src/case08.html'),
};

export default defineConfig({
  root: 'src',
  publicDir: resolve(__dirname, 'public'),

  plugins: [
    vitePugCompile(),
  ],

  css: {
    preprocessorOptions: {
      scss: {
        // 抑制 Bulma 舊版 SCSS 語法的 deprecation 警告
        silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'slash-div', 'if-function'],
      },
    },
  },

  build: {
    outDir: resolve(__dirname, 'dist'),
    emptyOutDir: true,
    rollupOptions: {
      input: pages,
      output: {
        assetFileNames: (info) => {
          const name = info.name || '';
          if (/\.(woff2?|ttf|eot)$/.test(name)) return 'assets/fonts/[name][extname]';
          if (/\.(png|jpe?g|gif|webp)$/.test(name))  return 'assets/images/[name][extname]';
          if (/\.css$/.test(name))                    return 'assets/css/[name][extname]';
          return 'assets/[name][extname]';
        },
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name].js',
      },
    },
  },

  server: {
    open: '/index.html',
    port: 3000,
  },
});
