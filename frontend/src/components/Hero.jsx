import { Link } from 'react-router-dom'

/**
 * Page banner.
 * headline: list of lines, each wraps on its own
 * cta: { label, to }
 * image: optional { src, alt }
 */
export default function Hero({ headline, subheadline, cta, image }) {
  return (
    <section className="bg-turmeric">
      <div className={`wrap grid items-center gap-10 pt-8 pb-32 md:pt-14 ${image ? 'md:grid-cols-[3fr_2fr]' : ''}`}>
        <div>
          <h1 className="max-w-[20ch] text-4xl/none sm:text-5xl/none lg:text-6xl/none">
            {headline.map((line) => (
              <span key={line} className="block">
                {line}{' '}
              </span>
            ))}
          </h1>
          <p className="mt-5 max-w-[52ch] text-xl">{subheadline}</p>
          <Link
            to={cta.to}
            className="mt-7 inline-block rounded-xl bg-ink px-6 py-3 font-semibold text-plate hover:bg-ink/85 focus-visible:outline-ink"
          >
            {cta.label}
          </Link>
        </div>
        {image && <img src={image.src} alt={image.alt} className="mx-auto w-full max-w-xs md:max-w-md" />}
      </div>
    </section>
  )
}
