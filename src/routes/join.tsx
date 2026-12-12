import { createFileRoute } from '@tanstack/react-router'
import { JoinPage } from '@/pages/Information'
import { pageHead } from '@/lib/site'

export const Route = createFileRoute('/join')({
  head: () => pageHead("Join Litoracircle", "Readers, authors, publishers, and literary participants are welcome. Introduce yourself and find your place in the Litoracircle community.", '/join'),
  component: JoinPage,
})

