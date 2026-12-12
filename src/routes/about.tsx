import { createFileRoute } from '@tanstack/react-router'
import { AboutPage } from '@/pages/Information'
import { pageHead } from '@/lib/site'

export const Route = createFileRoute('/about')({
  head: () => pageHead("About Litoracircle", "A welcoming literary community connecting readers, supporting authors, and helping remarkable books and ideas reach a wider audience.", '/about'),
  component: AboutPage,
})

