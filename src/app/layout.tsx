import type { Metadata } from "next"
import NextAuthProvider from "@/components/providers/session-provider"
import { Navbar } from "@/components/layout/navbar"
import "./globals.css"

export const metadata: Metadata = {
  title: "Jadwalku - Kelola Jadwal Booking Anda",
  description: "Platform booking online untuk mengelola jadwal layanan",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-slate-50">
        <NextAuthProvider>
          <Navbar />
          <main>{children}</main>
        </NextAuthProvider>
      </body>
    </html>
  )
}