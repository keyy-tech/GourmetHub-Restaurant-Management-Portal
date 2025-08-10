"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Plus, Edit, Trash2, Calendar, Clock, DollarSign, UserCheck, Phone, Mail } from "lucide-react"
import { users, staffSchedule } from "@/lib/database"
import { useAuth } from "@/contexts/auth-context"

export default function StaffPage() {
  const { user } = useAuth()
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedDepartment, setSelectedDepartment] = useState("all")

  // Filter staff members (exclude customers)
  const staffMembers = users.filter((u) => u.role === "admin" || u.role === "staff")

  const departments = [
    { name: "All Staff", value: "all" },
    { name: "Management", value: "admin" },
    { name: "Kitchen", value: "kitchen" },
    { name: "Service", value: "service" },
    { name: "Support", value: "support" },
  ]

  const getStatusColor = (isActive: boolean) => {
    return isActive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case "admin":
        return "bg-red-100 text-red-700"
      case "staff":
        return "bg-blue-100 text-blue-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  const todaySchedule = staffSchedule.filter((s) => s.date === "2024-01-15")

  return (
    <div className="p-6 space-y-6" style={{ backgroundColor: "#FFF9F5", minHeight: "100vh" }}>
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold" style={{ color: "#3E2723" }}>
            Staff Management
          </h1>
          <p className="text-lg mt-1" style={{ color: "#795548" }}>
            Manage your restaurant team and schedules
          </p>
        </div>
        <div className="flex gap-3">
          <Button className="bg-red-600 hover:bg-red-700 text-white">
            <Plus className="w-4 h-4 mr-2" />
            Add Staff Member
          </Button>
          <Button variant="outline" className="border-orange-300 text-orange-700 hover:bg-orange-50 bg-transparent">
            <Calendar className="w-4 h-4 mr-2" />
            Schedule Manager
          </Button>
        </div>
      </div>

      <Tabs defaultValue="staff" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="staff">Staff Directory</TabsTrigger>
          <TabsTrigger value="schedule">Today's Schedule</TabsTrigger>
          <TabsTrigger value="payroll">Payroll</TabsTrigger>
        </TabsList>

        <TabsContent value="staff" className="space-y-6">
          {/* Filters */}
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search staff members..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 border-orange-200 focus:border-red-500 focus:ring-red-500"
                />
              </div>
            </div>
            <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
              <SelectTrigger className="w-48 border-orange-200">
                <SelectValue placeholder="Filter by department" />
              </SelectTrigger>
              <SelectContent>
                {departments.map((dept) => (
                  <SelectItem key={dept.value} value={dept.value}>
                    {dept.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Staff Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="border-orange-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium" style={{ color: "#795548" }}>
                      Total Staff
                    </p>
                    <p className="text-2xl font-bold mt-2" style={{ color: "#3E2723" }}>
                      {staffMembers.length}
                    </p>
                  </div>
                  <div className="text-3xl p-3 rounded-full bg-blue-50">👥</div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium" style={{ color: "#795548" }}>
                      On Duty Today
                    </p>
                    <p className="text-2xl font-bold mt-2" style={{ color: "#3E2723" }}>
                      {todaySchedule.length}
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
                      Departments
                    </p>
                    <p className="text-2xl font-bold mt-2" style={{ color: "#3E2723" }}>
                      4
                    </p>
                  </div>
                  <div className="text-3xl p-3 rounded-full bg-purple-50">🏢</div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium" style={{ color: "#795548" }}>
                      Avg. Rating
                    </p>
                    <p className="text-2xl font-bold mt-2" style={{ color: "#3E2723" }}>
                      4.8
                    </p>
                  </div>
                  <div className="text-3xl p-3 rounded-full bg-yellow-50">⭐</div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Staff Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {staffMembers.map((staff) => (
              <Card key={staff.id} className="border-orange-200 hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-12 h-12">
                        <AvatarFallback className="bg-red-100 text-red-700">
                          {staff.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-semibold text-lg" style={{ color: "#3E2723" }}>
                          {staff.name}
                        </h3>
                        <p className="text-sm" style={{ color: "#795548" }}>
                          {staff.position}
                        </p>
                      </div>
                    </div>
                    <Badge className={getStatusColor(staff.isActive)}>{staff.isActive ? "Active" : "Inactive"}</Badge>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm" style={{ color: "#795548" }}>
                      <Mail className="w-4 h-4" />
                      {staff.email}
                    </div>
                    {staff.phone && (
                      <div className="flex items-center gap-2 text-sm" style={{ color: "#795548" }}>
                        <Phone className="w-4 h-4" />
                        {staff.phone}
                      </div>
                    )}
                    <div className="flex items-center gap-2 text-sm" style={{ color: "#795548" }}>
                      <Calendar className="w-4 h-4" />
                      Joined {staff.joinDate}
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <Badge className={getRoleColor(staff.role)}>
                      {staff.role.charAt(0).toUpperCase() + staff.role.slice(1)}
                    </Badge>
                    <div className="flex items-center gap-1 text-sm" style={{ color: "#795548" }}>
                      <UserCheck className="w-4 h-4" />
                      4.8 rating
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 border-orange-200 hover:bg-orange-50 bg-transparent"
                    >
                      <Edit className="w-3 h-3 mr-1" />
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-red-200 text-red-600 hover:bg-red-50 bg-transparent"
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="schedule" className="space-y-6">
          <Card className="border-orange-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2" style={{ color: "#3E2723" }}>
                <Clock className="w-5 h-5" />
                Today's Schedule - January 15, 2024
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {todaySchedule.map((schedule) => (
                  <div key={schedule.id} className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
                    <div className="flex items-center gap-4">
                      <Avatar className="w-10 h-10">
                        <AvatarFallback className="bg-blue-100 text-blue-700">
                          {schedule.staffName
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-semibold" style={{ color: "#3E2723" }}>
                          {schedule.staffName}
                        </h4>
                        <p className="text-sm" style={{ color: "#795548" }}>
                          {schedule.position}
                        </p>
                      </div>
                    </div>
                    <div className="text-center">
                      <p className="font-medium" style={{ color: "#3E2723" }}>
                        {schedule.startTime} - {schedule.endTime}
                      </p>
                      <Badge className="mt-1">{schedule.shift}</Badge>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold" style={{ color: "#3E2723" }}>
                        ${schedule.hourlyRate}/hr
                      </p>
                      <Badge className="bg-green-100 text-green-700">{schedule.status}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payroll" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-orange-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium" style={{ color: "#795548" }}>
                      Total Payroll
                    </p>
                    <p className="text-2xl font-bold mt-2" style={{ color: "#3E2723" }}>
                      $12,450
                    </p>
                    <p className="text-sm text-green-600">This month</p>
                  </div>
                  <div className="text-3xl p-3 rounded-full bg-green-50">💰</div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium" style={{ color: "#795548" }}>
                      Avg. Hourly Rate
                    </p>
                    <p className="text-2xl font-bold mt-2" style={{ color: "#3E2723" }}>
                      $19.67
                    </p>
                    <p className="text-sm" style={{ color: "#795548" }}>
                      Across all staff
                    </p>
                  </div>
                  <div className="text-3xl p-3 rounded-full bg-blue-50">⏰</div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium" style={{ color: "#795548" }}>
                      Total Hours
                    </p>
                    <p className="text-2xl font-bold mt-2" style={{ color: "#3E2723" }}>
                      632
                    </p>
                    <p className="text-sm" style={{ color: "#795548" }}>
                      This month
                    </p>
                  </div>
                  <div className="text-3xl p-3 rounded-full bg-purple-50">📊</div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="border-orange-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2" style={{ color: "#3E2723" }}>
                <DollarSign className="w-5 h-5" />
                Payroll Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {staffMembers.slice(0, 5).map((staff, index) => {
                  const hoursWorked = [160, 152, 168, 144, 156][index]
                  const hourlyRate = [25, 18, 16, 22, 20][index]
                  const totalPay = hoursWorked * hourlyRate

                  return (
                    <div key={staff.id} className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
                      <div className="flex items-center gap-4">
                        <Avatar className="w-10 h-10">
                          <AvatarFallback className="bg-red-100 text-red-700">
                            {staff.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-semibold" style={{ color: "#3E2723" }}>
                            {staff.name}
                          </h4>
                          <p className="text-sm" style={{ color: "#795548" }}>
                            {staff.position}
                          </p>
                        </div>
                      </div>
                      <div className="text-center">
                        <p className="font-medium" style={{ color: "#3E2723" }}>
                          {hoursWorked} hours
                        </p>
                        <p className="text-sm" style={{ color: "#795548" }}>
                          ${hourlyRate}/hr
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg" style={{ color: "#3E2723" }}>
                          ${totalPay.toLocaleString()}
                        </p>
                        <Badge className="bg-green-100 text-green-700">Paid</Badge>
                      </div>
                    </div>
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
