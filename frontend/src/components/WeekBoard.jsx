const week = [
  { day: 'Mon', focus: 'Chest', detail: 'Bench press, push-ups' },
  { day: 'Tue', focus: 'Back', detail: 'Rows, lat pulldown' },
  { day: 'Wed', focus: 'Legs', detail: 'Squats, lunges' },
  { day: 'Thu', focus: 'Rest', detail: 'Meals only', rest: true },
  { day: 'Fri', focus: 'Shoulders', detail: 'Overhead press, raises' },
  { day: 'Sat', focus: 'Arms', detail: 'Curls, dips' },
  { day: 'Sun', focus: 'Rest', detail: 'Meals only', rest: true },
]

export default function WeekBoard() {
  return (
    <section aria-labelledby="week-title" className="rounded-xl border-2 border-ink bg-plate p-4 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h2 id="week-title" className="text-3xl lg:text-4xl">A week on one board</h2>
        <p className="text-ink-soft">Sample plan</p>
      </div>
      <ol className="mt-5 divide-y divide-steel-line border-y-2 border-ink text-base lg:grid lg:grid-cols-7 lg:divide-x lg:divide-y-0">
        {week.map(({ day, focus, detail, rest }) => (
          <li
            key={day}
            className={`grid grid-cols-[3rem_6rem_1fr] items-baseline gap-2 px-2 py-2.5 lg:block lg:px-3 lg:pt-3 lg:pb-5 ${rest ? 'bg-steel' : ''}`}
          >
            <p className="text-ink-soft">{day}</p>
            <h3 className={`text-xl lg:mt-2 ${rest ? 'font-normal' : ''}`}>{focus}</h3>
            <p>{detail}</p>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-ink-soft">
        Each day will open with the exercises you assigned to it, ready for sets, reps and weights.
      </p>
    </section>
  )
}
