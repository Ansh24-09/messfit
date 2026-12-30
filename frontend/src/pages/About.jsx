import PageHeader from '../components/PageHeader.jsx'

export default function About() {
  return (
    <div className="wrap py-12 md:py-16">
      <PageHeader title="About MessFit">
        MessFit is for college students who live in hostels, eat mess food and exercise at campus gyms. Most trackers
        handle Indian mess meals poorly and take too long to fill in, so students stop logging within days.
      </PageHeader>
      <h2 className="mt-10 text-3xl">What it is not</h2>
      <p className="mt-3 max-w-[60ch]">
        MessFit gives general wellness information only. It does not diagnose anything or replace advice from a doctor
        or dietitian.
      </p>
    </div>
  )
}
