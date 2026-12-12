import { createFileRoute, notFound } from '@tanstack/react-router'
import { events } from '@/data/catalogue'
import { EventDetail } from '@/pages/Details'
import { pageHead } from '@/lib/site'

export const Route = createFileRoute('/events/$eventId')({
  loader: ({ params }) => {
    const item = events.find(item => item.id === params.eventId)
    if (!item) throw notFound()
    return item
  },
  head: ({ loaderData }) => loaderData ? pageHead(loaderData.title, loaderData.description, '/events/' + loaderData.id) : {},
  component: DetailPage,
})

function DetailPage() {
  const item = Route.useLoaderData()
  return <EventDetail event={item} />
}

