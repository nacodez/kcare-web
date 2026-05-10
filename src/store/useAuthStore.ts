import { create } from 'zustand';
// 1. Define what steps are allowed
type AuthStep = 'CHECK_EMAIL' | "ENTER_PASSWORD" | "CREATE_ACCOUNT";

// 2. Define the "Shape" of our store
interface AuthState {
    step: AuthStep,
    email: string,
    isLoading: boolean,
    setStep: (step: AuthStep) => void;
    setEmail: (email: string) => void
}

export const useAuthStore = create<AuthState>((set) => ({
    step: "CHECK_EMAIL",
    email: "",
    isLoading: false,
    setStep: (newStep) => set({ step: newStep }),
    setEmail: (newEmail) => set({ email: newEmail })
}))