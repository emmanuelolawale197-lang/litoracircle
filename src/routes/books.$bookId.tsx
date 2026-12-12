import { createFileRoute, notFound } from '@tanstack/react-router'
import { books } from '@/data/catalogue'
import { BookDetail } from '@/pages/Details'
import { pageHead } from '@/lib/site'

export const Route = createFileRoute('/books/$bookId')({
  loader: ({ params }) => {
    const item = books.find(item => item.id === params.bookId)
    if (!item) throw notFound()
    return item
  },
  head: ({ loaderData }) => loaderData ? pageHead(loaderData.title, loaderData.description, '/books/' + loaderData.id) : {},
  component: DetailPage,
})

function DetailPage() {
  const item = Route.useLoaderData()
  return <BookDetail book={item} />
}

