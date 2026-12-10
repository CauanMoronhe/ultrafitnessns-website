import { createHash } from 'node:crypto'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const PROD_CSP_META = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self'",
  "font-src 'self'",
  "img-src 'self' data:",
  'frame-src https://www.google.com/maps/embed',
  'child-src https://www.google.com/maps/embed',
  "connect-src 'self'",
  "worker-src 'none'",
  "manifest-src 'none'",
  "media-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
  "object-src 'none'",
].join('; ')

const PERMISSIONS_POLICY = [
  'accelerometer=()',
  'autoplay=()',
  'camera=()',
  'display-capture=()',
  'encrypted-media=()',
  'fullscreen=(self "https://www.google.com")',
  'geolocation=()',
  'gyroscope=()',
  'hid=()',
  'magnetometer=()',
  'microphone=()',
  'midi=()',
  'payment=()',
  'picture-in-picture=()',
  'publickey-credentials-get=()',
  'screen-wake-lock=()',
  'serial=()',
  'usb=()',
  'xr-spatial-tracking=()',
].join(', ')

const COMMON_SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'X-Permitted-Cross-Domain-Policies': 'none',
  'X-DNS-Prefetch-Control': 'off',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': PERMISSIONS_POLICY,
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin',
  'Origin-Agent-Cluster': '?1',
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function securityHardeningPlugin() {
  return {
    name: 'security-hardening',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        let updatedHtml = html

        const cspMetaTag = `  <meta http-equiv="Content-Security-Policy" content="${PROD_CSP_META}" />\n`
        if (!updatedHtml.includes('http-equiv="Content-Security-Policy"')) {
          updatedHtml = updatedHtml.replace(
            /(<meta\s+name="referrer"[^>]*>\r?\n)/i,
            `$1${cspMetaTag}`,
          )
        }

        if (!ctx.bundle) {
          return updatedHtml
        }

        for (const [fileName, output] of Object.entries(ctx.bundle)) {
          let content = null
          if (output.type === 'chunk' && fileName.endsWith('.js')) {
            content = output.code
          } else if (output.type === 'asset' && fileName.endsWith('.css')) {
            content = output.source
          }

          if (content === null) continue

          const integrity = `sha384-${createHash('sha384').update(content).digest('base64')}`
          const escapedPath = escapeRegExp(`/${fileName}`)

          const scriptPattern = new RegExp(
            `(<script\\b[^>]*\\bsrc=["']${escapedPath}["'])(?![^>]*\\bintegrity=)`,
            'g',
          )
          const linkPattern = new RegExp(
            `(<link\\b[^>]*\\bhref=["']${escapedPath}["'])(?![^>]*\\bintegrity=)`,
            'g',
          )

          updatedHtml = updatedHtml.replace(scriptPattern, `$1 integrity="${integrity}"`)
          updatedHtml = updatedHtml.replace(linkPattern, `$1 integrity="${integrity}"`)
        }

        return updatedHtml
      },
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  plugins: [react(), securityHardeningPlugin()],
  build: {
    sourcemap: false,
    cssMinify: true,
  },
  server: {
    fs: {
      strict: true,
    },
    headers: COMMON_SECURITY_HEADERS,
  },
  preview: {
    headers: {
      ...COMMON_SECURITY_HEADERS,
      'Content-Security-Policy': `${PROD_CSP_META}; frame-ancestors 'none'`,
    },
  },
})
