export default function ComingSoon({ title }) {
  return (
    <div className="grid min-h-[50vh] place-items-center rounded-3xl bg-white">
      <div className="text-center">
        <h1 className="text-2xl font-semibold">{title}</h1>
        <p className="mt-1 text-sm text-gray-500">This section is coming soon.</p>
      </div>
    </div>
  )
}
