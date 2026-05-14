import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Calendar, CheckCircle, Star } from "lucide-react"

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-white to-slate-50 py-20">
        <div className="container px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Kelola Booking Layanan Kamu dengan Lebih Mudah
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              Platform booking online. Terima booking dari pelanggan, kelola jadwal, dan kembangkan bisnis kamu.
            </p>
            <div className="mt-10 flex justify-center gap-4">
              <Link href="/register">
                <Button size="lg">Mulai Gratis<ArrowRight className="ml-2 h-4 w-4" /></Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline">Masuk</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Fitur Unggulan</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Calendar className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold">Kalender Cerdas</h3>
              <p className="mt-2 text-sm text-muted-foreground">Atur jadwal berdasarkan ketersediaan</p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <CheckCircle className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold">Notifikasi Otomatis</h3>
              <p className="mt-2 text-sm text-muted-foreground">Kirim reminder & konfirmasi booking</p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Star className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold">Statistik Lengkap</h3>
              <p className="mt-2 text-sm text-muted-foreground">Lihat performa bisnis</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-slate-900 py-20">
        <div className="container px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-white">Siap Memulai?</h2>
            <p className="mt-4 text-slate-300">Daftar sekarang dan mulai terima booking</p>
            <Link href="/register" className="mt-8 inline-block">
              <Button size="lg" variant="secondary">Daftar Gratis</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container px-4">
          <p className="text-center text-sm text-muted-foreground">
            © 2026 Jadwalku. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}