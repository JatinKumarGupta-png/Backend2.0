import { useState } from 'react'
import { Link } from 'react-router'

const Register = () => {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    console.log('Registration submitted:', { username, email, password })
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#10090c] px-5 py-12 text-white">
      <section className="relative w-full max-w-md rounded-xl border border-white/10 bg-[#171014]/90 p-8 shadow-2xl shadow-black/40 backdrop-blur sm:p-10">
        <div className="mb-8">
          <p className="mb-3 text-xs font-semibold uppercase text-[#31b8c6]">Get started</p>
          <h1 className="text-3xl font-semibold">Create your account</h1>
          <p className="mt-2 text-sm text-zinc-400">A few details and you're ready to go.</p>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="username" className="mb-2 block text-sm font-medium text-zinc-200">Username</label>
            <input
              id="username"
              name="username"
              type="text"
              autoComplete="username"
              required
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="Choose a username"
              className="w-full rounded-lg border border-white/10 bg-black/25 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-[#31b8c6] focus:ring-2 focus:ring-[#31b8c6]/20"
            />
          </div>
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-zinc-200">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-lg border border-white/10 bg-black/25 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-[#31b8c6] focus:ring-2 focus:ring-[#31b8c6]/20"
            />
          </div>
          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-medium text-zinc-200">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Create a password"
              className="w-full rounded-lg border border-white/10 bg-black/25 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-[#31b8c6] focus:ring-2 focus:ring-[#31b8c6]/20"
            />
          </div>
          <button type="submit" className="w-full rounded-lg bg-[#31b8c6] px-4 py-3 text-sm font-semibold text-[#10090c] shadow-lg shadow-black/20 transition hover:bg-[#279eaa] focus:outline-none focus:ring-2 focus:ring-[#31b8c6] focus:ring-offset-2 focus:ring-offset-[#171014]">
            Create account
          </button>
        </form>

        <p className="mt-7 text-center text-sm text-zinc-400">
          Already have an account? <Link to="/login" className="font-medium text-[#31b8c6] transition hover:text-[#61d0d8]">Sign in</Link>
        </p>
      </section>
    </main>
  )
}

export default Register