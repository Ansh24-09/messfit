import PageHeader from '../components/PageHeader.jsx'

const inputClass = 'mt-1 block w-full rounded-xl border-2 border-steel-line bg-steel px-4 py-2.5'

export default function Login() {
  return (
    <div className="wrap py-12 md:py-16">
      <PageHeader title="Log in">
        Student, coach and admin accounts are not ready yet. This form is a placeholder and does not accept any
        details.
      </PageHeader>
      <form className="mt-8 max-w-md rounded-xl border-2 border-ink bg-plate p-5 sm:p-6">
        <fieldset disabled className="space-y-4">
          <legend className="sr-only">Log in to MessFit</legend>
          <label className="block font-medium">
            Email
            <input type="email" className={inputClass} />
          </label>
          <label className="block font-medium">
            Password
            <input type="password" className={inputClass} />
          </label>
          <button type="submit" className="w-full rounded-xl bg-ink-soft px-6 py-3 font-semibold text-plate">
            Log in (coming soon)
          </button>
        </fieldset>
      </form>
    </div>
  )
}
