import { createFileRoute, notFound } from '@tanstack/react-router'
import { authors } from '@/data/catalogue'
import { AuthorDetail } from '@/pages/Details'
import { pageHead } from '@/lib/site'

export const Route = createFileRoute('/authors/$authorId')({
  loader: ({ params }) => {
    const item = authors.find(item => item.id === params.authorId)
    if (!item) throw notFound()
    return item
  },
  head: ({ loaderData }) => loaderData ? pageHead(loaderData.name, loaderData.shortBio, '/authors/' + loaderData.id) : {},
  component: DetailPage,
})

function DetailPage() {
  const item = Route.useLoaderData()
  return <AuthorDetail author={item} />
}

