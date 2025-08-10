"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar } from "@/components/ui/calendar"
import {
  Search,
  Plus,
  CalendarIcon,
  Clock,
  Users,
  Phone,
  MapPin,
  CheckCircle,
  XCircle,
  AlertCircle,
} from "lucide-react"
import { reservations, tables } from "@/lib/database"
import { useAuth } from "@/contexts/auth-context"

export default function ReservationsPage() {
  const { user } = useAuth()
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [selectedStatus, setSelectedStatus] = useState("all")

  const statusConfig = {
    pending: { color: "bg-yellow-100 text-yellow-700", icon: AlertCircle },
    confirmed: { color: "bg-green-100 text-green-700", icon: CheckCircle },
    cancelled: { color: "bg-red-100 text-red-700", icon: XCircle },
    completed: { color: "bg-gray-100 text-gray-700", icon: CheckCircle },
  }

  const timeSlots = ["17:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00"]

  const getTableStatus = (tableNumber: string) => {
    const table = tables.find((t) => `Table ${t.number}` === tableNumber)
    return table?.status || "available"
  }

  const todayReservations = reservations.filter((r) => r.date === "2024-01-15")

  return (
    <div className="p-6 space-y-6" style={{ backgroundColor: "#FFF9F5", minHeight: "100vh" }}>
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold" style={{ color: "#3E2723" }}>
            Reservations
          </h1>
          <p className="text-lg mt-1" style={{ color: "#795548" }}>
            Manage table bookings and customer reservations
          </p>
        </div>
        <div className="flex gap-3">
          <Button className="bg-red-600 hover:bg-red-700 text-white">
            <Plus className="w-4 h-4 mr-2" />
            New Reservation
          </Button>
          <Button variant="outline" className="border-orange-300 text-orange-700 hover:bg-orange-50 bg-transparent">
            <CalendarIcon className="w-4 h-4 mr-2" />
            View Calendar
          </Button>
        </div>
      </div>

      <Tabs defaultValue="today" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="today">Today's Reservations</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="calendar">Calendar View</TabsTrigger>
          <TabsTrigger value="tables">Table Layout</TabsTrigger>
        </TabsList>

        <TabsContent value="today" className="space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="border-orange-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium" style={{ color: "#795548" }}>
                      Today's Reservations
                    </p>
                    <p className="text-2xl font-bold mt-2" style={{ color: "#3E2723" }}>
                      {todayReservations.length}
                    </p>
                  </div>
                  <div className="text-3xl p-3 rounded-full bg-blue-50">📅</div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium" style={{ color: "#795548" }}>
                      Confirmed
                    </p>
                    <p className="text-2xl font-bold mt-2" style={{ color: "#3E2723" }}>
                      {todayReservations.filter((r) => r.status === "confirmed").length}
                    </p>
                  </div>
                  <div className="text-3xl p-3 rounded-full bg-green-50">✅</div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium" style={{ color: "#795548" }}>
                      Pending
                    </p>
                    <p className="text-2xl font-bold mt-2" style={{ color: "#3E2723" }}>
                      {todayReservations.filter((r) => r.status === "pending").length}
                    </p>
                  </div>
                  <div className="text-3xl p-3 rounded-full bg-yellow-50">⏳</div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium" style={{ color: "#795548" }}>
                      Total Guests
                    </p>
                    <p className="text-2xl font-bold mt-2" style={{ color: "#3E2723" }}>
                      {todayReservations.reduce((sum, r) => sum + r.partySize, 0)}
                    </p>
                  </div>
                  <div className="text-3xl p-3 rounded-full bg-purple-50">👥</div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Filters */}
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search reservations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 border-orange-200 focus:border-red-500 focus:ring-red-500"
                />
              </div>
            </div>
            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="w-48 border-orange-200">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="confirmed">Confirmed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Reservations List */}
          <div className="space-y-4">
            {todayReservations.map((reservation) => {
              const config = statusConfig[reservation.status as keyof typeof statusConfig]

              return (
                <Card key={reservation.id} className="border-orange-200 hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <Avatar className="w-12 h-12">
                          <AvatarFallback className="bg-blue-100 text-blue-700">
                            {reservation.customerName
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="font-semibold text-lg" style={{ color: "#3E2723" }}>
                            {reservation.customerName}
                          </h3>
                          <div className="flex items-center gap-4 text-sm" style={{ color: "#795548" }}>
                            <div className="flex items-center gap-1">
                              <Phone className="w-4 h-4" />
                              {reservation.phone}
                            </div>
                            <div className="flex items-center gap-1">
                              <Users className="w-4 h-4" />
                              Party of {reservation.partySize}
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {reservation.time}
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              {reservation.table}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <Badge className={config.color}>
                          <config.icon className="w-3 h-3 mr-1" />
                          {reservation.status.charAt(0).toUpperCase() + reservation.status.slice(1)}
                        </Badge>

                        <div className="flex gap-2">
                          {reservation.status === "pending" && (
                            <>
                              <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                                Confirm
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="border-red-200 text-red-600 hover:bg-red-50 bg-transparent"
                              >
                                Cancel
                              </Button>
                            </>
                          )}
                          {reservation.status === "confirmed" && (
                            <>
                              <Button
                                size="sm"
                                variant="outline"
                                className="border-orange-200 hover:bg-orange-50 bg-transparent"
                              >
                                Edit
                              </Button>
                              <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                                Check In
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    {reservation.notes && (
                      <div className="mt-4 p-3 bg-orange-50 rounded-lg">
                        <p className="text-sm" style={{ color: "#795548" }}>
                          <strong>Notes:</strong> {reservation.notes}
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="upcoming" className="space-y-6">
          <Card className="border-orange-200">
            <CardHeader>
              <CardTitle style={{ color: "#3E2723" }}>Upcoming Reservations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {reservations.map((reservation) => (
                  <div key={reservation.id} className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
                    <div className="flex items-center gap-4">
                      <Avatar className="w-10 h-10">
                        <AvatarFallback className="bg-blue-100 text-blue-700">
                          {reservation.customerName
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-semibold" style={{ color: "#3E2723" }}>
                          {reservation.customerName}
                        </h4>
                        <p className="text-sm" style={{ color: "#795548" }}>
                          {reservation.date} at {reservation.time}
                        </p>
                      </div>
                    </div>
                    <div className="text-center">
                      <p className="font-medium" style={{ color: "#3E2723" }}>
                        Party of {reservation.partySize}
                      </p>
                      <p className="text-sm" style={{ color: "#795548" }}>
                        {reservation.table}
                      </p>
                    </div>
                    <Badge className={statusConfig[reservation.status as keyof typeof statusConfig].color}>
                      {reservation.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="calendar" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="border-orange-200">
              <CardHeader>
                <CardTitle style={{ color: "#3E2723" }}>Select Date</CardTitle>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="rounded-md border border-orange-200"
                />
              </CardContent>
            </Card>

            <div className="lg:col-span-2">
              <Card className="border-orange-200">
                <CardHeader>
                  <CardTitle style={{ color: "#3E2723" }}>Time Slots - {selectedDate?.toDateString()}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-3">
                    {timeSlots.map((time) => {
                      const isBooked = reservations.some(
                        (r) => r.time === time && r.date === selectedDate?.toISOString().split("T")[0],
                      )

                      return (
                        <Button
                          key={time}
                          variant={isBooked ? "secondary" : "outline"}
                          className={`p-4 h-auto ${isBooked ? "bg-red-100 text-red-700" : "border-orange-200 hover:bg-orange-50"}`}
                          disabled={isBooked}
                        >
                          <div className="text-center">
                            <div className="font-semibold">{time}</div>
                            <div className="text-xs">{isBooked ? "Booked" : "Available"}</div>
                          </div>
                        </Button>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="tables" className="space-y-6">
          <Card className="border-orange-200">
            <CardHeader>
              <CardTitle style={{ color: "#3E2723" }}>Restaurant Floor Plan</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-4 gap-4">
                {tables.map((table) => {
                  const statusColors = {
                    available: "bg-green-100 border-green-300 text-green-700",
                    occupied: "bg-red-100 border-red-300 text-red-700",
                    reserved: "bg-yellow-100 border-yellow-300 text-yellow-700",
                    cleaning: "bg-gray-100 border-gray-300 text-gray-700",
                  }

                  return (
                    <Card
                      key={table.id}
                      className={`p-4 text-center cursor-pointer hover:shadow-lg transition-all duration-300 ${statusColors[table.status as keyof typeof statusColors]}`}
                    >
                      <div className="font-bold text-lg">Table {table.number}</div>
                      <div className="text-sm">{table.seats} seats</div>
                      <div className="text-xs mt-1">{table.location}</div>
                      <Badge className="mt-2" variant="secondary">
                        {table.status}
                      </Badge>
                    </Card>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
