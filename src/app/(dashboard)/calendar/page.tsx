"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChevronLeft, ChevronRight } from "lucide-react"

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = React.useState(new Date())
  
  const currentMonth = currentDate.getMonth()
  const currentYear = currentDate.getFullYear()
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate()
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay()

  const monthNames = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"]
  const dayNames = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"]

  const bookings = [
    { date: "15", time: "10:00", customer: "John Doe", service: "Konsultasi" },
    { date: "15", time: "14:00", customer: "Jane Smith", service: "Therapy" },
  ]

  const getBookingsForDate = (day: number) => bookings.filter(b => b.date === day.toString())

  const prevMonth = () => setCurrentDate(new Date(currentYear, currentMonth - 1, 1))
  const nextMonth = () => setCurrentDate(new Date(currentYear, currentMonth + 1, 1))

  const days = []
  for (let i = 0; i < firstDayOfMonth; i++) days.push(<div key={`empty-${i}`} className="h-24 border" />)
  for (let day = 1; day <= daysInMonth; day++) {
    const dayBookings = getBookingsForDate(day)
    const isToday = day === new Date().getDate() && currentMonth === new Date().getMonth() && currentYear === new Date().getFullYear()
    days.push(
      <div key={day} className={`h-24 border p-1 cursor-pointer hover:bg-accent/50 ${isToday ? "bg-primary/10" : ""}`}>
        <div className={`text-sm font-medium ${isToday ? "text-primary" : ""}`}>{day}</div>
        <div className="space-y-1 mt-1">
          {dayBookings.slice(0, 2).map((b, i) => (
            <div key={i} className="text-xs truncate bg-primary/10 px-1 rounded">{b.time} {b.customer}</div>
          ))}
          {dayBookings.length > 2 && <div className="text-xs text-muted-foreground">+{dayBookings.length - 2} more</div>}
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-1 flex-col">
      <div className="border-b bg-white px-6 py-4">
        <h1 className="text-2xl font-bold">Kalender</h1>
        <p className="text-muted-foreground">Lihat dan kelola jadwal booking</p>
      </div>

      <div className="flex-1 p-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Button variant="outline" size="icon" onClick={prevMonth}><ChevronLeft className="h-4 w-4" /></Button>
                <CardTitle>{monthNames[currentMonth]} {currentYear}</CardTitle>
                <Button variant="outline" size="icon" onClick={nextMonth}><ChevronRight className="h-4 w-4" /></Button>
              </div>
              <Button variant="outline" onClick={() => setCurrentDate(new Date())}>Hari Ini</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-1">
              {dayNames.map(d => <div key={d} className="text-center text-sm font-medium p-2">{d}</div>)}
              {days}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}