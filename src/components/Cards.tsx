import { ArrowRight, MapPin } from 'lucide-react'
import { books, bookAuthors, isBookByAuthor } from '@/data/catalogue'
import type { Book, Author, Article, LiteraryEvent } from '@/data/catalogue'
import { dateLabel } from '@/lib/site'

export function Image({ src, alt, className = '', width = 800, priority = false }: { src: string; alt: string; className?: string; width?: number; priority?: boolean }) {
  return <img src={`/.netlify/images?url=${encodeURIComponent(src)}&w=${width}&q=85&fm=webp`} srcSet={`/.netlify/images?url=${encodeURIComponent(src)}&w=${Math.round(width / 2)}&q=85&fm=webp ${Math.round(width / 2)}w, /.netlify/images?url=${encodeURIComponent(src)}&w=${width}&q=85&fm=webp ${width}w`} sizes={`(max-width: 640px) 90vw, ${width / 2}px`} alt={alt} className={className} loading={priority ? 'eager' : 'lazy'} decoding="async" fetchPriority={priority ? 'high' : 'auto'} />
}

export function BookCard({ book }: { book: Book }) {
  const creditedAuthors = bookAuthors(book)
  return <article className="book-card"><a href={`/books/${book.id}`} className="book-image"><Image src={book.cover} alt={`${book.title} — book cover`} width={600} /><span className="book-image-label">{book.shelf}</span></a><div className="card-content"><p className="eyebrow small">{book.shelf}</p><h3><a href={`/books/${book.id}`}>{book.title}</a></h3><p className="byline">by {creditedAuthors.map((author,index) => <span key={author.id}>{index > 0 && " & "}<a href={`/authors/${author.id}`}>{author.name}</a></span>)}</p><p className="card-description">{book.description}</p><a href={`/books/${book.id}`} className="text-link">View Book <ArrowRight size={15} /></a></div></article>
}

export function Portrait({ author, priority = false }: { author: Author; priority?: boolean }) {
  return author.image ? <Image src={author.image} alt={author.name} className="portrait" width={700} priority={priority} /> : <div className="author-monogram" aria-label={`${author.name}; no portrait supplied`}><span>{author.name.split(' ').map(name => name[0]).slice(0, 2).join('')}</span><span className="monogram-name">{author.name}</span><small>THE AUTHOR’S WORDS, IN FOCUS</small></div>
}

export function AuthorCard({ author }: { author: Author }) {
  const authorBooks = books.filter(book => isBookByAuthor(book, author.id))
  return <article className="author-card"><a className="author-image" href={`/authors/${author.id}`}><Portrait author={author} /></a><div className="card-content"><p className="eyebrow small">{author.country || 'Author spotlight'}</p><h3><a href={`/authors/${author.id}`}>{author.name}</a></h3><p className="card-description">{author.shortBio}</p><div className="associated-book"><span>ON OUR SHELVES</span>{authorBooks.map(book => <a key={book.id} href={`/books/${book.id}`}>{book.title}</a>)}</div><a className="text-link" href={`/authors/${author.id}`}>View Author <ArrowRight size={15} /></a></div></article>
}

export function ArticleVisual({ article, priority = false }: { article: Article; priority?: boolean }) {
  const book = books.find(book => book.id === article.bookId)
  if (article.image) return <Image src={article.image} alt={article.imageAlt || article.title} width={1200} priority={priority} />
  if (book) return <div className="article-book-visual"><Image src={book.cover} alt={`${book.title} — reviewed book`} width={500} priority={priority} /></div>
  return <div className="article-type-visual"><span>In conversation</span><p>The stories<br />behind the stories.</p><span>LITORACIRCLE EDITORIAL</span></div>
}

export function ArticleCard({ article }: { article: Article }) {
  return <article className="article-card"><a href={`/articles/${article.slug}`} className="article-image"><ArticleVisual article={article} /></a><div className="card-content"><p className="eyebrow small">{article.category}</p><h3><a href={`/articles/${article.slug}`}>{article.title}</a></h3><p className="card-description">{article.excerpt}</p><p className="article-meta"><time dateTime={article.date}>{dateLabel(article.date, true)}</time><span>·</span>{article.readMinutes} min read</p><a href={`/articles/${article.slug}`} className="text-link">Read article <ArrowRight size={15} /></a></div></article>
}

export function EventCard({ event }: { event: LiteraryEvent }) {
  const date = new Date(event.start)
  const isPast = date.getTime() < Date.now()
  const book = books.find(book => book.id === event.bookId)!
  return <article className="event-card"><div className="event-top"><time className="date-block" dateTime={event.start}><span>{date.toLocaleString('en-GB', { month: 'short', timeZone: 'UTC' })}</span><strong>{date.getUTCDate()}</strong><small>{date.getUTCFullYear()}</small></time><span className="tag">{isPast ? 'Past event' : event.type}</span><a className="event-mini-cover" href={`/books/${book.id}`}><Image src={book.cover} alt={`${book.title} — event reading`} width={160} /></a></div><h3><a href={`/events/${event.id}`}>{event.title}</a></h3><p className="event-location"><MapPin size={14} />{event.location}</p><p className="event-time">{event.timeLabel} · {event.durationMinutes} minutes</p><p className="card-description">{event.description}</p><a className="text-link" href={`/events/${event.id}`}>{isPast ? 'Explore the event' : 'View event details'} <ArrowRight size={15} /></a></article>
}
