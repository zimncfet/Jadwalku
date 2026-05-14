"use client"

import * as React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search } from "lucide-react"

export default function BookingsPage() {
  const [bookings] = React.useState([
    { id: "1", customerName: "John Doe", customerEmail: "john@example.com", service: "Konsultasi", date: "15 Mei 2026", time: "10:00", status: "CONFIRMED" },
    { id: "2", customerName: "Jane Smith", customerEmail: "jane@example.com", service: "Therapy", date: "15 Mei 2026", time: "14:00", status: "PENDING" },
    { id: "3", customerName: "Bob Wilson", customerEmail: "bob@example.com", service: "Coaching", date: "16 Mei 2026", time: "09:00", status: "CONFIRMED" },
  ])

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "CONFIRMED": return <Badge variant="default">Confirmed</Badge>
      case "PENDING": return <Badge variant="secondary">Pending</Badge>
      case "CANCELLED": return <Badge variant="destructive">Cancelled</Badge>
      default: return <Badge>{status}</Badge>
    }
  }

  return (
    <div className="flex flex-1 flex-col">
      <div className="border-b bg-white px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Bookings</h1>
            <p className="text-muted-foreground">Kelola semua booking layanan kamu</p>
          </div>
          <Link href="/bookings/create"><Button>Tambah Booking</Button></Link>
        </div>
      </div>

      <div className="flex-1 space-y-4 p-6">
        <div className="flex gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Cari booking..."
              className="h-10 w-full rounded-md border border-input bg-background pl-10 pr-4 text-sm"
            />
          </div>
        </div>

        <Card>
          <CardContent className="p-0">
            <table className="w-full caption-bottom text-sm">
              <thead className="[&_tr]:border-b">
                <tr className="border-b">
                  <th className="h-12 px-4 text-left font-medium text-muted-foreground">Customer</th>
                  <th className="h-12 px-4 text-left font-medium text-muted-foreground">Layanan</th>
                  <th className="h-12 px-4 text-left font-medium text-muted-foreground">Jadwal</th>
                  <th className="h-12 px-4 text-left font-medium text-muted-foreground">Waktu</th>
                  <th className="h-12 px-4 text-left font-medium text-muted-foreground">Status</th>
                  <th className="h-12 px-4 text-right font-medium text-muted-foreground">Aksi</th>
                </tr>
              </thead>
              <tbody className="[&_tr]:border-b">
                {bookings.map((booking) => (
                  <tr key={booking.id} className="border-b">
                    <td className="p-4">
                      <div className="font-medium">{booking.customerName}</div>
                      <div className="text-sm text-muted-foreground">{booking.customerEmail}</div>
                    </td>
                    <td className="p-4">{booking.service}</td>
                    <td className="p-4">{booking.date}</td>
                    <td className="p-4">{booking.time}</td>
                    <td className="p-4">{getStatusBadge(booking.status)}</td>
                    <td className="p-4 text-right">
                      <Link href={`/bookings/${booking.id}`}><Button variant="ghost" size="sm">Lihat</Button></Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}