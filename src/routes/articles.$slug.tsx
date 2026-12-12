import { createFileRoute, notFound } from '@tanstack/react-router'
import { articles } from '@/data/catalogue'
import { ArticleDetail } from '@/pages/Details'
import { pageHead } from '@/lib/site'

export const Route = createFileRoute('/articles/$slug')({
  loader: ({ params }) => {
    const item = articles.find(item => item.slug === params.slug)
    if (!item) throw notFound()
    return item
  },
  head: ({ loaderData }) => loaderData ? pageHead(loaderData.title, loaderData.excerpt, '/articles/' + loaderData.slug, 'article') : {},
  component: DetailPage,
})

function DetailPage() {
  const item = Route.useLoaderData()
  return <ArticleDetail article={item} />
}

