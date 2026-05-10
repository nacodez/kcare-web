"use client"
import { authService } from "@/service/authService";
import { useAuthStore } from "@/store/useAuthStore";
import { useState } from "react";

export default function Home() {
  const { step, setStep, email, setEmail, } = useAuthStore();
  const [password, setPassword] = useState("")

  const handleContinue = async () => {

    try {
      const data = await authService.checkUser(email);
      if (data.exists) {
        setStep('ENTER_PASSWORD')
      } else {
        setStep("CREATE_ACCOUNT")
      }
    } catch (error) {
      alert("Connection error")
    }

  }

  const handleRegister = async () => {
    try {
      const data = await authService.register(email, password);
      console.log("Registration successful!", data);
      alert("Welcome to Kcare!")
    } catch (error) {
      console.error("Registration failed", error)
      alert("Registration failed")
    }
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl">

        {/* STEP 1: CHECK EMAIL */}
        {step === "CHECK_EMAIL" && (
          <div className="flex flex-col gap-4">
            <h1 className="text-2xl font-bold text-center">Enter your email</h1>
            <input
              type="email"
              placeholder="Email address"
              className="w-full p-3 rounded-lg border border-zinc-300 focus:ring-2 focus:ring-black outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button
              className="w-full bg-black text-white p-3 rounded-lg hover:bg-zinc-800 transition-all"
              onClick={handleContinue}
            >
              Continue
            </button>
          </div>
        )}

        {/* STEP 2: ENTER PASSWORD */}
        {step === "ENTER_PASSWORD" && (
          <div className="flex flex-col gap-4">
            <h1 className="text-2xl font-bold text-center">Welcome back</h1>
            <p className="text-center text-zinc-500">Logging in as {email}</p>
            <input
              type="password"
              placeholder="Password"
              className="w-full p-3 rounded-lg border border-zinc-300 focus:ring-2 focus:ring-black outline-none"
            />
            <div className="flex gap-2">
              <button
                className="flex-1 border border-zinc-300 p-3 rounded-lg hover:bg-zinc-50"
                onClick={() => setStep("CHECK_EMAIL")}
              >
                Back
              </button>
              <button className="flex-1 bg-black text-white p-3 rounded-lg hover:bg-zinc-800">
                Login
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: CREATE ACCOUNT */}
        {step === "CREATE_ACCOUNT" && (
          <div className="flex flex-col gap-4">
            <h1 className="text-2xl font-bold text-center">Join KCare</h1>
            <p className="text-center text-zinc-500">Creating account for {email}</p>
            <input
              type="password"
              placeholder="Choose Password"
              className="w-full p-3 rounded-lg border border-zinc-300"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
            <button className="w-full bg-black text-white p-3 rounded-lg" onClick={handleRegister}>
              Register
            </button>
            <button className="text-sm text-zinc-500 underline" onClick={() => setStep("CHECK_EMAIL")}>
              Back
            </button>
          </div>
        )}

      </div>
    </div>
  );

}
