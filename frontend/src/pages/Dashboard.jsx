import mealImage from '../assets/meal.svg'
import progressImage from '../assets/progress.svg'
import workoutImage from '../assets/workout.svg'
import Card from '../components/Card.jsx'
import PageHeader from '../components/PageHeader.jsx'

const panels = [
  {
    title: 'Today’s workout',
    description: 'The exercises you planned for today, ready to log.',
    image: workoutImage,
  },
  {
    title: 'Today’s meals',
    description: 'What you ate at the mess, with estimated protein and calories.',
    image: mealImage,
  },
  {
    title: 'This week',
    description: 'Workouts done, protein intake and your current streak.',
    image: progressImage,
  },
]

export default function Dashboard() {
  return (
    <div className="wrap py-12 md:py-16">
      <PageHeader title="Dashboard">
        Your training and meals for the week will show here. These panels are placeholders until logging is built.
      </PageHeader>
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {panels.map(({ title, description, image }) => (
          <li key={title}>
            <Card title={title} description={description} image={{ src: image, alt: '' }} />
          </li>
        ))}
      </ul>
    </div>
  )
}
