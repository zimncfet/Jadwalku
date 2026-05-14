import { RegisterForm } from "@/components/auth/register-form"

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold">Daftar</h1>
          <p className="text-muted-foreground mt-2">Buat akun baru gratis</p>
        </div>
        <RegisterForm />
      </div>
    </div>
  )
}