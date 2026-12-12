export const siteName = 'Litoracircle'
export const siteDescription = 'Discover remarkable books, meet the authors behind them, and become part of a welcoming literary community. Author promotion, and stories worth sharing.'
export const siteUrl = 'https://litoracircle.online'
export const email = 'hello@litoracircle.live'
export const authorEmail = 'contact@litoracircle.live'
export const supportEmail = 'support@litoracircle.live'
export const phone = '+44 7412933636'

export function pageHead(title: string, description: string, path: string, type = 'website') {
  return {
    meta: [
      { title: `${title} | ${siteName}` },
      { name: 'description', content: description },
      { property: 'og:title', content: `${title} | ${siteName}` },
      { property: 'og:description', content: description },
      { property: 'og:url', content: `${siteUrl}${path}` },
      { property: 'og:type', content: type },
    ],
    links: [{ rel: 'canonical', href: `${siteUrl}${path}` }],
  }
}

export function dateLabel(date: string, short = false) {
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: short ? 'short' : 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(date))
}
