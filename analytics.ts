import type { Plugin } from 'vite'

/** Adds the Cloudflare Web Analytics beacon to production builds that have a token. */
export function analytics(token: string | undefined): Plugin {
  return {
    name: 'cloudflare-web-analytics',
    apply: 'build', // Never on the dev server.
    transformIndexHtml() {
      if (!token) return
      if (!/^[a-f0-9]{32}$/i.test(token)) throw new Error('VITE_CF_BEACON_TOKEN should be 32 letters and numbers.')
      return [
        {
          tag: 'script',
          attrs: {
            defer: true,
            src: 'https://static.cloudflareinsights.com/beacon.min.js',
            'data-cf-beacon': JSON.stringify({ token }),
          },
          injectTo: 'body',
        },
      ]
    },
  }
}
