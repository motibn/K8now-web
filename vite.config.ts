import fs from 'node:fs'
import path from 'path'
import type { Plugin } from 'vite'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

/** `vite preview` סטטי ברירת מחדל לא תמיד מפנה נתיבי SPA ל־index.html — זה גורם ל־404 על /thank-you */
function spaPreviewFallback(): Plugin {
  return {
    name: 'spa-preview-fallback',
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        const accept = req.headers.accept ?? ''
        if (!accept.includes('text/html')) {
          next()
          return
        }
        const pathname = (req.url ?? '').split('?')[0] ?? ''
        if (pathname === '/' || pathname === '' || pathname === '/index.html') {
          next()
          return
        }
        if (path.extname(pathname) !== '') {
          next()
          return
        }
        req.url = '/index.html'
        next()
      })
    },
  }
}

/** עמוד HTML נפרד לכל כתבה: פייסבוק ווואטסאפ לא מריצים JS, ולכן הכותרת והתמונה חייבות להיות בקובץ */
function articlePages(): Plugin {
  return {
    name: 'article-pages',
    closeBundle() {
      const read = (f: string) => JSON.parse(fs.readFileSync(path.resolve(__dirname, 'src/app/articles', f), 'utf8'))
      const { articles, indexable } = read('articles.json')
      const { hub } = read('meta.json')
      const distDir = path.resolve(__dirname, 'dist')
      const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8')
      const site = 'https://www.k8now.com'
      const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
      const pages = [
        // lp2: בלי קובץ משלו הדף מוגש עם ה-canonical של הדף הראשי
        {
          route: 'lp2', title: 'יותר מקום למשפחה, יותר זמן לחיים | קריית שמונה',
          description: 'גלו איך יכולים להיראות החיים שלכם בקריית שמונה, בלב הגליל.',
          image: '/og-image.png', alt: 'קריית שמונה',
        },
        { route: 'articles', title: hub.title, description: hub.description, image: articles[0].og, alt: hub.heading },
        ...articles.map((a: any) => ({
          route: `articles/${a.slug}`, title: `${a.title} | הבחירה הצפונית`, description: a.lead, image: a.og, alt: a.alt,
        })),
      ]
      for (const p of pages) {
        const values: Record<string, string> = {
          description: p.description, 'og:description': p.description, 'twitter:description': p.description,
          'og:title': p.title, 'twitter:title': p.title, 'og:url': `${site}/${p.route}`,
          'og:image': site + p.image, 'twitter:image': site + p.image, 'og:image:alt': p.alt,
          'og:type': p.route === 'articles' ? 'website' : 'article',
          robots: indexable ? 'index, follow' : 'noindex, nofollow',
        }
        const html = template
          .replace(/<title>[^<]*<\/title>/, () => `<title>${esc(p.title)}</title>`)
          .replace(/(<link rel="canonical" href=")[^"]*/, (_m, a) => a + `${site}/${p.route}`)
          .replace(/(<meta (?:name|property)="([^"]+)" content=")([^"]*)/g, (m, a, key) => (key in values ? a + esc(values[key]) : m))
          .replace(/\s*<link rel="preload" as="image" href="\/hero-1920\.avif"[^>]*>/, '')
        fs.mkdirSync(path.join(distDir, p.route), { recursive: true })
        fs.writeFileSync(path.join(distDir, p.route, 'index.html'), html)
      }
      const sitemap = path.join(distDir, 'sitemap.xml')
      if (indexable && fs.existsSync(sitemap)) {
        const urls = pages.map((p) => `  <url>\n    <loc>${site}/${p.route}</loc>\n  </url>\n`).join('')
        fs.writeFileSync(sitemap, fs.readFileSync(sitemap, 'utf8').replace('</urlset>', urls + '</urlset>'))
      }
    },
  }
}

/** Nginx סטטי בלי try_files לא משרת SPA — קובץ אמיתי בנתיב נותן index.html מהבילד */
function copySpaRouteIndexHtml(routes: string[]): Plugin {
  return {
    name: 'copy-spa-route-index-html',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist')
      const src = path.join(distDir, 'index.html')
      if (!fs.existsSync(src)) return
      for (const route of routes) {
        const destDir = path.join(distDir, ...route.split('/').filter(Boolean))
        const dest = path.join(destDir, 'index.html')
        fs.mkdirSync(destDir, { recursive: true })
        fs.copyFileSync(src, dest)
      }
    },
  }
}

function figmaAssetResolver() {
  return {
    name: 'figma-asset-resolver',
    resolveId(id) {
      if (id.startsWith('figma:asset/')) {
        const filename = id.replace('figma:asset/', '')
        return path.resolve(__dirname, 'src/assets', filename)
      }
    },
  }
}

export default defineConfig({
  plugins: [
    spaPreviewFallback(),
    copySpaRouteIndexHtml([
      'thank-you',
      'lp2',
      'lp2/thank-you',
      'hi-tech',
      'hi-tech/thank-you',
      'hi-tech/jobs',
      'k8music',
      'k8music/thank-you',
      'admin/login',
      'admin/jobs',
      'admin/jobs/new',
    ]),
    articlePages(),
    figmaAssetResolver(),
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(__dirname, './src'),
    },
  },

  // File types to support raw imports. Never add .css, .tsx, or .ts files to this.
  assetsInclude: ['**/*.svg', '**/*.csv'],
})
