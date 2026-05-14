"use client"

import * as React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, Clock, DollarSign } from "lucide-react"

export default function ServicesPage() {
  const [services] = React.useState([
    { id: "1", name: "Konsultasi", description: "Konsultasi singkat 30 menit", duration: 30, price: 100000, color: "#3b82f6", isActive: true, bookingsCount: 15 },
    { id: "2", name: "Therapy", description: "Sesi therapy 1 jam", duration: 60, price: 250000, color: "#10b981", isActive: true, bookingsCount: 8 },
    { id: "3", name: "Coaching", description: "Coaching session 1 jam", duration: 60, price: 300000, color: "#f59e0b", isActive: true, bookingsCount: 5 },
  ])

  return (
    <div className="flex flex-1 flex-col">
      <div className="border-b bg-white px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Layanan</h1>
            <p className="text-muted-foreground">Kelola layanan yang kamu tawarkan</p>
          </div>
          <Link href="/services/create"><Button><Plus className="mr-2 h-4 w-4" />Tambah Layanan</Button></Link>
        </div>
      </div>

      <div className="flex-1 space-y-4 p-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map(service => (
            <Card key={service.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>{service.name}</CardTitle>
                  <div className="h-3 w-3 rounded-full" style={{ backgroundColor: service.color }} />
                </div>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center text-sm">
                    <Clock className="mr-2 h-4 w-4 text-muted-foreground" />
                    {service.duration} menit
                  </div>
                  <div className="flex items-center text-sm">
                    <DollarSign className="mr-2 h-4 w-4 text-muted-foreground" />
                    Rp {service.price.toLocaleString("id-ID")}
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <Badge variant={service.isActive ? "default" : "secondary"}>{service.isActive ? "Aktif" : "Nonaktif"}</Badge>
                    <span className="text-sm text-muted-foreground">{service.bookingsCount} bookings</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}