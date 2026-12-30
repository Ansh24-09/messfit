import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'

export default function NotFound() {
  return (
    <div className="wrap py-12 md:py-16">
      <PageHeader title="Page not found">There is no page at this address.</PageHeader>
      <Link to="/" className="mt-6 inline-block font-semibold underline decoration-2 underline-offset-4">
        Go to the home page
      </Link>
    </div>
  )
}
