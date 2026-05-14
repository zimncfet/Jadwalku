"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Calendar, Home, Settings, Users, Ticket } from "lucide-react"

const sidebarItems = [
  { title: "Dashboard", href: "/dashboard", icon: <Home className="h-5 w-5" /> },
  { title: "Bookings", href: "/bookings", icon: <Ticket className="h-5 w-5" /> },
  { title: "Kalender", href: "/calendar", icon: <Calendar className="h-5 w-5" /> },
  { title: "Layanan", href: "/services", icon: <Settings className="h-5 w-5" /> },
  { title: "Team", href: "/team", icon: <Users className="h-5 w-5" /> },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 border-r bg-background hidden md:flex md:flex-col">
      <nav className="flex flex-col gap-1 p-4">
        {sidebarItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              pathname === item.href ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
            )}
          >
            {item.icon}
            {item.title}
          </Link>
        ))}
      </nav>
    </aside>
  )
}