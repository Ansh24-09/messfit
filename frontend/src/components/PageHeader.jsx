export default function PageHeader({ title, children }) {
  return (
    <div className="max-w-[60ch]">
      <title>{`${title} | MessFit`}</title>
      <h1 className="text-4xl lg:text-5xl">{title}</h1>
      <p className="mt-4 text-xl text-ink-soft">{children}</p>
    </div>
  )
}
