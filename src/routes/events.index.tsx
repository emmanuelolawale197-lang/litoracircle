import { createFileRoute } from '@tanstack/react-router'
import { EventsPage } from '@/pages/Library'
import { pageHead } from '@/lib/site'

export const Route = createFileRoute('/events/')({
  head: () => pageHead("Literary Events", "Explore upcoming literary discussions, reading sessions, author spotlights, and the Litoracircle event archive.", '/events'),
  component: EventsPage,
})

