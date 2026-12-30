import mealImage from '../assets/meal.svg'
import messTray from '../assets/mess-tray.svg'
import plannerImage from '../assets/planner.svg'
import progressImage from '../assets/progress.svg'
import workoutImage from '../assets/workout.svg'
import Card from '../components/Card.jsx'
import Hero from '../components/Hero.jsx'
import WeekBoard from '../components/WeekBoard.jsx'

const features = [
  {
    title: 'Weekly workout planner',
    description: 'Assign exercises to each day of the week, like chest on Monday.',
    image: plannerImage,
  },
  {
    title: 'Daily workout log',
    description: 'Record sets, reps and weights, with history and personal bests.',
    image: workoutImage,
  },
  {
    title: 'Meal manager',
    description: 'Plan and log meals from a mess menu that admins maintain.',
    image: mealImage,
  },
  {
    title: 'Progress dashboard',
    description: 'See weekly workouts, protein intake and streaks.',
    image: progressImage,
    action: { label: 'Open the dashboard', to: '/dashboard' },
  },
]

const plate = [
  { food: 'Roti', count: 2 },
  { food: 'Dal', count: 1 },
  { food: 'Curd', count: 1 },
]

export default function Home() {
  return (
    <>
      <title>MessFit: workouts and mess meals for hostel students</title>

      <Hero
        headline={['Plan your lifts by weekday.', 'Log mess food in your own words.']}
        subheadline="MessFit is a fitness tracker for students who live in hostels, eat from the mess and train at the campus gym. It is still being built."
        cta={{ label: 'Look at the dashboard', to: '/dashboard' }}
        image={{ src: messTray, alt: 'A steel mess tray with rotis, rice, dal, curd and a green sabzi' }}
      />

      <div className="wrap -mt-20">
        <WeekBoard />
      </div>

      <section aria-labelledby="meal-title" className="wrap grid items-center gap-8 py-16 md:grid-cols-2 md:gap-16 md:py-24">
        <div>
          <h2 id="meal-title" className="text-3xl lg:text-4xl">Type what was on the plate</h2>
          <p className="mt-4 max-w-[46ch]">
            The planned meal log will use the Gemini API to split a sentence into food items and estimate their
            nutrition. You check the list before anything is saved.
          </p>
        </div>
        <figure>
          <blockquote className="rounded-xl border-2 border-ink bg-plate px-5 py-4 text-2xl">
            2 rotis, dal and curd
          </blockquote>
          <ul aria-label="Food items found in the sentence" className="mt-3 grid grid-cols-3 gap-3">
            {plate.map(({ food, count }) => (
              <li key={food} className="flex justify-between rounded-xl bg-turmeric px-3.5 py-3 font-semibold sm:px-5">
                {food} <span>{count}</span>
              </li>
            ))}
          </ul>
          <figcaption className="mt-3 text-base text-ink-soft">Example of how an entry would be read</figcaption>
        </figure>
      </section>

      <section aria-labelledby="features-title" className="wrap pb-16 md:pb-24">
        <h2 id="features-title" className="text-3xl lg:text-4xl">Planned features</h2>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ title, description, image, action }) => (
            <li key={title}>
              <Card title={title} description={description} image={{ src: image, alt: '' }} action={action} />
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
