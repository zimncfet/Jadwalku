"use client"

import * as React from "react"
import Link from "next/link"
import { useSession, signOut } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Calendar, LogOut, Menu, User, Home, Settings, Users } from "lucide-react"
import { cn } from "@/lib/utils"

export function Navbar() {
  const { data: session } = useSession()
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <Calendar className="h-6 w-6" />
            <span className="text-xl font-bold">Jadwalku</span>
          </Link>
          
          {session && (
            <nav className="hidden md:flex items-center gap-4">
              <Link href="/dashboard" className="text-sm font-medium text-muted-foreground hover:text-foreground">Dashboard</Link>
              <Link href="/bookings" className="text-sm font-medium text-muted-foreground hover:text-foreground">Bookings</Link>
              <Link href="/calendar" className="text-sm font-medium text-muted-foreground hover:text-foreground">Kalender</Link>
              <Link href="/services" className="text-sm font-medium text-muted-foreground hover:text-foreground">Layanan</Link>
            </nav>
          )}
        </div>

        <div className="flex items-center gap-2">
          {session ? (
            <>
              <div className="hidden md:flex items-center gap-2">
                <span className="text-sm text-muted-foreground">{session.user?.name || session.user?.email}</span>
                <Button variant="ghost" size="sm" onClick={() => signOut()}><LogOut className="h-4 w-4 mr-2" />Logout</Button>
              </div>
              <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsOpen(!isOpen)}><Menu className="h-5 w-5" /></Button>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/login"><Button variant="ghost" size="sm">Login</Button></Link>
              <Link href="/register"><Button size="sm">Daftar</Button></Link>
            </div>
          )}
        </div>
      </div>

      {isOpen && session && (
        <div className="border-t md:hidden">
          <nav className="flex flex-col p-4 gap-2">
            <Link href="/dashboard" className="flex items-center gap-2 p-2"><Home className="h-4 w-4" />Dashboard</Link>
            <Link href="/bookings" className="flex items-center gap-2 p-2"><Calendar className="h-4 w-4" />Bookings</Link>
            <Link href="/calendar" className="flex items-center gap-2 p-2"><Calendar className="h-4 w-4" />Kalender</Link>
            <Link href="/services" className="flex items-center gap-2 p-2"><Settings className="h-4 w-4" />Layanan</Link>
          </nav>
        </div>
      )}
    </header>
  )
}