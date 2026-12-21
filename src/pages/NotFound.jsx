import { Link } from 'react-router'

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center
                     justify-center">

      <h1 className="text-4xl font-bold">404</h1>

      <p className="mt-2 text-gray-600">
        Page not found
      </p>

      <Link
        to="/"
        className="mt-4 text-emerald-700 underline"
      >
        Back to Home
      </Link>

    </main>
  )
}