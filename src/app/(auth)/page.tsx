'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function LoginPage() {
    const router = useRouter()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [isRegistred, setIsRegistred] = useState(false)

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        console.log('Logging in with:', email, password)
        if (!isRegistred) {
            router.push("/")
        }
        else {
            router.push("/register")
        }
        // We will add the Supabase login logic here next!
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 p-4">
            <div className="w-full max-w-md space-y-8 rounded-2xl bg-white p-8 shadow-xl">
                <h1 className="text-center text-3xl font-bold tracking-tight text-zinc-900">
                    Welcome Back
                </h1>
                <form onSubmit={handleLogin} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-zinc-700">Email address</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="mt-1 block w-full rounded-lg border border-zinc-300 px-3 py-2 shadow-sm focus:border-zinc-950 focus:outline-none focus:ring-1 focus:ring-zinc-950"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-zinc-700">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="mt-1 block w-full rounded-lg border border-zinc-300 px-3 py-2 shadow-sm focus:border-zinc-950 focus:outline-none focus:ring-1 focus:ring-zinc-950"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full rounded-lg bg-zinc-950 px-4 py-2 text-white transition-colors hover:bg-zinc-800"
                    >
                        Continue
                    </button>
                </form>
            </div>
        </div>
    )
}
