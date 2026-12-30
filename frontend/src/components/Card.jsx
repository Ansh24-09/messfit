import { Link } from 'react-router-dom'

/**
 * Card for lists and grids.
 * image: { src, alt }, use an empty alt when the picture is decorative
 * action: optional { label, to }
 */
export default function Card({ title, description, image, action }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border-2 border-ink bg-plate">
      <img src={image.src} alt={image.alt} className="aspect-[2/1] w-full border-b-2 border-ink object-cover" />
      <div className="flex flex-1 flex-col items-start p-5">
        <h3 className="text-2xl">{title}</h3>
        <p className="mt-2 mb-4 text-ink-soft">{description}</p>
        {action && (
          <Link to={action.to} className="mt-auto font-semibold underline decoration-2 underline-offset-4 hover:decoration-turmeric">
            {action.label}
          </Link>
        )}
      </div>
    </article>
  )
}
