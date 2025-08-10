"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, Plus, Calendar, Users, ShoppingCart, MenuIcon } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import { orders, reservations } from "@/lib/database"

// Admin Dashboard Component
function AdminDashboard({ user }: { user: any }) {
  const stats = [
    {
      label: "Today's Revenue",
      value: "$1,245",
      icon: "💰",
      trend: "+12%",
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      label: "Active Orders",
      value: "12",
      icon: "📦",
      trend: "3 new",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
    {
      label: "Table Occupancy",
      value: "8/12",
      icon: "🪑",
      trend: "67%",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      label: "Staff On Duty",
      value: "6",
      icon: "👨‍🍳",
      trend: "All present",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
  ]

  const quickLinks = [
    { label: "Menu Management", icon: "🍽️", href: "/menu", badge: "4 updates" },
    { label: "Staff Management", icon: "👨‍🍳", href: "/staff", badge: "2 requests" },
    { label: "Analytics", icon: "📊", href: "/reports", badge: null },
    { label: "Settings", icon: "⚙️", href: "/settings", badge: null },
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold" style={{ color: "#3E2723" }}>
            Admin Dashboard
          </h1>
          <p className="text-lg mt-1" style={{ color: "#795548" }}>
            Complete restaurant overview and management
          </p>
        </div>
        <div className="flex gap-3">
          <Button className="bg-red-600 hover:bg-red-700 text-white">
            <Plus className="w-4 h-4 mr-2" />
            New Order
          </Button>
          <Button variant="outline" className="border-orange-300 text-orange-700 hover:bg-orange-50 bg-transparent">
            <Users className="w-4 h-4 mr-2" />
            Manage Staff
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="border-orange-200 hover:shadow-lg transition-all duration-300 hover:scale-105">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium" style={{ color: "#795548" }}>
                    {stat.label}
                  </p>
                  <p className="text-2xl font-bold mt-2" style={{ color: "#3E2723" }}>
                    {stat.value}
                  </p>
                  <p className={`text-sm mt-1 ${stat.color}`}>{stat.trend}</p>
                </div>
                <div className={`text-3xl p-3 rounded-full ${stat.bgColor}`}>{stat.icon}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickLinks.map((link, index) => (
          <Card
            key={index}
            className="border-orange-200 hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer"
            onClick={() => (window.location.href = link.href)}
          >
            <CardContent className="p-6 text-center">
              <div className="text-4xl mb-3">{link.icon}</div>
              <h3 className="font-semibold text-lg mb-2" style={{ color: "#3E2723" }}>
                {link.label}
              </h3>
              {link.badge && <Badge className="bg-red-600 text-white">{link.badge}</Badge>}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

// Staff Dashboard Component
function StaffDashboard({ user }: { user: any }) {
  const myOrders = orders.filter((order) => order.serverId === user.id)
  const todayReservations = reservations.slice(0, 3)

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold" style={{ color: "#3E2723" }}>
            Staff Dashboard
          </h1>
          <p className="text-lg mt-1" style={{ color: "#795548" }}>
            Welcome back, {user.name} - {user.position}
          </p>
        </div>
        <div className="flex gap-3">
          <Button className="bg-red-600 hover:bg-red-700 text-white">
            <Plus className="w-4 h-4 mr-2" />
            New Order
          </Button>
          <Button variant="outline" className="border-orange-300 text-orange-700 hover:bg-orange-50 bg-transparent">
            <Calendar className="w-4 h-4 mr-2" />
            View Schedule
          </Button>
        </div>
      </div>

      {/* Staff Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-orange-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium" style={{ color: "#795548" }}>
                  My Orders Today
                </p>
                <p className="text-2xl font-bold mt-2" style={{ color: "#3E2723" }}>
                  {myOrders.length}
                </p>
              </div>
              <div className="text-3xl p-3 rounded-full bg-blue-50">📦</div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-orange-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium" style={{ color: "#795548" }}>
                  Tables Assigned
                </p>
                <p className="text-2xl font-bold mt-2" style={{ color: "#3E2723" }}>
                  5
                </p>
              </div>
              <div className="text-3xl p-3 rounded-full bg-green-50">🪑</div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-orange-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium" style={{ color: "#795548" }}>
                  Tips Earned
                </p>
                <p className="text-2xl font-bold mt-2" style={{ color: "#3E2723" }}>
                  $45.20
                </p>
              </div>
              <div className="text-3xl p-3 rounded-full bg-yellow-50">💰</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* My Orders & Reservations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-orange-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2" style={{ color: "#3E2723" }}>
              <ShoppingCart className="w-5 h-5" />
              My Active Orders
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {myOrders.map((order, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                  <div>
                    <p className="font-medium" style={{ color: "#3E2723" }}>
                      {order.id} - {order.table}
                    </p>
                    <p className="text-sm" style={{ color: "#795548" }}>
                      {order.items.length} items - ${order.total}
                    </p>
                  </div>
                  <Badge variant={order.status === "Ready" ? "default" : "secondary"}>{order.status}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-orange-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2" style={{ color: "#3E2723" }}>
              <Calendar className="w-5 h-5" />
              Today's Reservations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {todayReservations.map((reservation, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                  <div>
                    <p className="font-medium" style={{ color: "#3E2723" }}>
                      {reservation.customerName}
                    </p>
                    <p className="text-sm" style={{ color: "#795548" }}>
                      {reservation.time} - Party of {reservation.partySize}
                    </p>
                  </div>
                  <Badge>{reservation.status}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

// Customer Dashboard Component
function CustomerDashboard({ user }: { user: any }) {
  const myOrders = orders.filter((order) => order.customerId === user.id)
  const myReservations = reservations.filter((res) => res.customerId === user.id)

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold" style={{ color: "#3E2723" }}>
            Welcome, {user.name}!
          </h1>
          <p className="text-lg mt-1" style={{ color: "#795548" }}>
            Your dining experience at GourmetHub
          </p>
        </div>
        <div className="flex gap-3">
          <Button className="bg-red-600 hover:bg-red-700 text-white">
            <MenuIcon className="w-4 h-4 mr-2" />
            View Menu
          </Button>
          <Button variant="outline" className="border-orange-300 text-orange-700 hover:bg-orange-50 bg-transparent">
            <Calendar className="w-4 h-4 mr-2" />
            Make Reservation
          </Button>
        </div>
      </div>

      {/* Customer Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-orange-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium" style={{ color: "#795548" }}>
                  Total Orders
                </p>
                <p className="text-2xl font-bold mt-2" style={{ color: "#3E2723" }}>
                  {myOrders.length}
                </p>
              </div>
              <div className="text-3xl p-3 rounded-full bg-blue-50">📦</div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-orange-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium" style={{ color: "#795548" }}>
                  Reservations
                </p>
                <p className="text-2xl font-bold mt-2" style={{ color: "#3E2723" }}>
                  {myReservations.length}
                </p>
              </div>
              <div className="text-3xl p-3 rounded-full bg-green-50">📅</div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-orange-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium" style={{ color: "#795548" }}>
                  Loyalty Points
                </p>
                <p className="text-2xl font-bold mt-2" style={{ color: "#3E2723" }}>
                  1,250
                </p>
              </div>
              <div className="text-3xl p-3 rounded-full bg-yellow-50">⭐</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Orders & Upcoming Reservations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-orange-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2" style={{ color: "#3E2723" }}>
              <Clock className="w-5 h-5" />
              Recent Orders
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {myOrders.map((order, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                  <div>
                    <p className="font-medium" style={{ color: "#3E2723" }}>
                      Order {order.id}
                    </p>
                    <p className="text-sm" style={{ color: "#795548" }}>
                      {order.date} - ${order.total}
                    </p>
                  </div>
                  <Badge variant={order.status === "Completed" ? "default" : "secondary"}>{order.status}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-orange-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2" style={{ color: "#3E2723" }}>
              <Calendar className="w-5 h-5" />
              My Reservations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {myReservations.map((reservation, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                  <div>
                    <p className="font-medium" style={{ color: "#3E2723" }}>
                      {reservation.date}
                    </p>
                    <p className="text-sm" style={{ color: "#795548" }}>
                      {reservation.time} - Party of {reservation.partySize}
                    </p>
                  </div>
                  <Badge>{reservation.status}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions for Customers */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Browse Menu", icon: "🍽️", href: "/menu" },
          { label: "Order Online", icon: "🛒", href: "/order" },
          { label: "Make Reservation", icon: "📅", href: "/reservations" },
          { label: "Order History", icon: "📋", href: "/orders" },
        ].map((action, index) => (
          <Card
            key={index}
            className="border-orange-200 hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer"
            onClick={() => (window.location.href = action.href)}
          >
            <CardContent className="p-6 text-center">
              <div className="text-4xl mb-3">{action.icon}</div>
              <h3 className="font-semibold text-lg" style={{ color: "#3E2723" }}>
                {action.label}
              </h3>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default function DashboardPage() {
  const { user, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="p-6 flex items-center justify-center min-h-screen" style={{ backgroundColor: "#FFF9F5" }}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p style={{ color: "#3E2723" }}>Loading dashboard...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    window.location.href = "/login"
    return null
  }

  return (
    <div className="p-6" style={{ backgroundColor: "#FFF9F5", minHeight: "100vh" }}>
      {user.role === "admin" && <AdminDashboard user={user} />}
      {user.role === "staff" && <StaffDashboard user={user} />}
      {user.role === "customer" && <CustomerDashboard user={user} />}
    </div>
  )
}
