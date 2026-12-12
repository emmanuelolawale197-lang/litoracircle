import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { Header, Footer } from '@/components/Site'
import { siteName, siteDescription } from '@/lib/site'
import '../site.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: siteName,
      },
      {
        name: 'description',
        content: siteDescription,
      },
      {
        property: 'og:title',
        content: siteName,
      },
      {
        property: 'og:description',
        content: siteDescription,
      },
      {
        property: 'og:type',
        content: 'website',
      },
      { property: 'og:site_name', content: siteName },
      {
        name: 'twitter:card',
        content: 'summary_large_image',
      },
    ],
    links: [
      { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..700&family=Instrument+Sans:wght@400..700&display=swap' },
    ],
  }),
  shellComponent: RootDocument,
  notFoundComponent: () => <div className="container not-found"><p className="eyebrow">A NEW CHAPTER</p><h1>This page isn’t on our shelves.</h1><p>Explore our books, discover an author, or head back to the circle.</p><a className="button" href="/">Back to Litoracircle</a></div>,
  errorComponent: ({ reset }) => <div className="container not-found"><p className="eyebrow">LET’S TRY THAT AGAIN</p><h1>This chapter couldn’t load.</h1><p>Please try again, or return to the home page to explore the circle.</p><div className="button-row"><button className="button" onClick={reset}>Try again</button><a className="text-link" href="/">Back to Litoracircle</a></div></div>,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Scripts />
      </body>
    </html>
  )
}
