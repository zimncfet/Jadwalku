import { LoginForm } from "@/components/auth/login-form"

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold">Masuk</h1>
          <p className="text-muted-foreground mt-2">Selamat datang kembali</p>
        </div>
        <LoginForm />
      </div>
    </div>
  )
}