"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Clock, User, MapPin, CheckCircle, AlertCircle, Timer, ChefHat } from "lucide-react"

export default function OrdersPage() {
  const [selectedView, setSelectedView] = useState("kitchen")

  const statusConfig = {
    Pending: { color: "#F1C40F", icon: Clock, bgColor: "bg-yellow-50", textColor: "text-yellow-700" },
    Preparing: { color: "#3498DB", icon: ChefHat, bgColor: "bg-blue-50", textColor: "text-blue-700" },
    Ready: { color: "#2ECC71", icon: CheckCircle, bgColor: "bg-green-50", textColor: "text-green-700" },
    Served: { color: "#27AE60", icon: CheckCircle, bgColor: "bg-green-50", textColor: "text-green-700" },
    Completed: { color: "#95A5A6", icon: CheckCircle, bgColor: "bg-gray-50", textColor: "text-gray-700" },
  }

  const orders = [
    {
      id: "#1234",
      customer: "John Smith",
      table: "Table 5",
      items: [
        { name: "Gourmet Cheeseburger", quantity: 2, notes: "No onions" },
        { name: "French Fries", quantity: 1, notes: "" },
        { name: "Coca Cola", quantity: 2, notes: "Extra ice" },
      ],
      total: 28.97,
      status: "Pending",
      orderTime: "2:15 PM",
      estimatedTime: "15 min",
      server: "Alice Johnson",
      priority: "normal",
    },
    {
      id: "#1235",
      customer: "Sarah Davis",
      table: "Table 2",
      items: [
        { name: "Grilled Salmon", quantity: 1, notes: "Medium rare" },
        { name: "Caesar Salad", quantity: 1, notes: "Dressing on side" },
        { name: "White Wine", quantity: 2, notes: "Chardonnay" },
      ],
      total: 45.98,
      status: "Preparing",
      orderTime: "2:10 PM",
      estimatedTime: "8 min",
      server: "Mike Wilson",
      priority: "high",
    },
    {
      id: "#1236",
      customer: "Robert Brown",
      table: "Table 8",
      items: [
        { name: "Margherita Pizza", quantity: 2, notes: "Extra cheese" },
        { name: "Garden Salad", quantity: 1, notes: "Italian dressing" },
        { name: "Iced Tea", quantity: 3, notes: "Unsweetened" },
      ],
      total: 32.97,
      status: "Ready",
      orderTime: "2:05 PM",
      estimatedTime: "Ready!",
      server: "Emma Davis",
      priority: "normal",
    },
    {
      id: "#1237",
      customer: "Lisa Wilson",
      table: "Table 12",
      items: [
        { name: "Quinoa Buddha Bowl", quantity: 1, notes: "Extra avocado" },
        { name: "Fresh Lemonade", quantity: 1, notes: "Less sugar" },
      ],
      total: 19.98,
      status: "Served",
      orderTime: "1:55 PM",
      estimatedTime: "Served",
      server: "Tom Anderson",
      priority: "normal",
    },
  ]

  const columns = [
    { id: "pending", title: "Pending Orders", status: "Pending", wipLimit: 10 },
    { id: "preparing", title: "In Kitchen", status: "Preparing", wipLimit: 8 },
    { id: "ready", title: "Ready to Serve", status: "Ready", wipLimit: 5 },
    { id: "served", title: "Served", status: "Served", wipLimit: null },
  ]

  const getOrdersByStatus = (status: string) => {
    return orders.filter((order) => order.status === status)
  }

  const getElapsedTime = (orderTime: string) => {
    // Simple elapsed time calculation for demo
    const now = new Date()
    const order = new Date(`${now.toDateString()} ${orderTime}`)
    const diff = Math.floor((now.getTime() - order.getTime()) / (1000 * 60))
    return diff > 0 ? `${diff} min ago` : "Just now"
  }

  return (
    <div className="p-6 space-y-6" style={{ backgroundColor: "#FFF9F5", minHeight: "100vh" }}>
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold" style={{ color: "#3E2723" }}>
            Order Management
          </h1>
          <p className="text-lg mt-1" style={{ color: "#795548" }}>
            Kitchen Dashboard - Real-time Order Tracking
          </p>
        </div>
        <div className="flex gap-3">
          <Button
            variant={selectedView === "kitchen" ? "default" : "outline"}
            className={
              selectedView === "kitchen" ? "bg-red-600 hover:bg-red-700" : "border-orange-200 hover:bg-orange-50"
            }
            onClick={() => setSelectedView("kitchen")}
          >
            Kitchen Orders
          </Button>
          <Button
            variant={selectedView === "delivery" ? "default" : "outline"}
            className={
              selectedView === "delivery" ? "bg-red-600 hover:bg-red-700" : "border-orange-200 hover:bg-orange-50"
            }
            onClick={() => setSelectedView("delivery")}
          >
            Delivery Status
          </Button>
        </div>
      </div>

      {/* Order Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {columns.map((column) => {
          const columnOrders = getOrdersByStatus(column.status)
          const config = statusConfig[column.status as keyof typeof statusConfig]

          return (
            <Card key={column.id} className="border-orange-200">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium" style={{ color: "#795548" }}>
                      {column.title}
                    </p>
                    <p className="text-2xl font-bold mt-1" style={{ color: "#3E2723" }}>
                      {columnOrders.length}
                    </p>
                    {column.wipLimit && (
                      <p className="text-xs mt-1" style={{ color: "#795548" }}>
                        Limit: {column.wipLimit}
                      </p>
                    )}
                  </div>
                  <div className={`p-3 rounded-full ${config.bgColor}`}>
                    <config.icon className={`w-5 h-5 ${config.textColor}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {columns.map((column) => {
          const columnOrders = getOrdersByStatus(column.status)
          const config = statusConfig[column.status as keyof typeof statusConfig]

          return (
            <div key={column.id} className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-lg flex items-center gap-2" style={{ color: "#3E2723" }}>
                  <config.icon className={`w-5 h-5 ${config.textColor}`} />
                  {column.title}
                  <Badge variant="secondary" className="ml-2">
                    {columnOrders.length}
                  </Badge>
                </h3>
                {column.wipLimit && columnOrders.length >= column.wipLimit && (
                  <AlertCircle className="w-5 h-5 text-red-500" />
                )}
              </div>

              <div className="space-y-3">
                {columnOrders.map((order) => (
                  <Card
                    key={order.id}
                    className={`border-l-4 hover:shadow-lg transition-all duration-300 ${
                      order.priority === "high" ? "border-l-red-500" : "border-l-orange-300"
                    }`}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg" style={{ color: "#3E2723" }}>
                            {order.id}
                          </CardTitle>
                          <CardDescription className="flex items-center gap-2 mt-1">
                            <MapPin className="w-3 h-3" />
                            {order.table}
                          </CardDescription>
                        </div>
                        <div className="text-right">
                          <Badge className={`${config.bgColor} ${config.textColor} border-0`}>{order.status}</Badge>
                          {order.priority === "high" && (
                            <Badge className="bg-red-100 text-red-700 ml-1">Priority</Badge>
                          )}
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent className="space-y-3">
                      <div className="flex items-center gap-2 text-sm" style={{ color: "#795548" }}>
                        <User className="w-3 h-3" />
                        {order.customer}
                      </div>

                      <div className="space-y-1">
                        {order.items.map((item, index) => (
                          <div key={index} className="flex justify-between text-sm">
                            <span style={{ color: "#3E2723" }}>
                              {item.quantity}x {item.name}
                            </span>
                            {item.notes && (
                              <span className="text-xs italic" style={{ color: "#795548" }}>
                                {item.notes}
                              </span>
                            )}
                          </div>
                        ))}
                      </div>

                      <div className="flex justify-between items-center pt-2 border-t border-orange-100">
                        <div className="flex items-center gap-2 text-sm" style={{ color: "#795548" }}>
                          <Timer className="w-3 h-3" />
                          {getElapsedTime(order.orderTime)}
                        </div>
                        <div className="font-bold" style={{ color: "#3E2723" }}>
                          ${order.total}
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Avatar className="w-6 h-6">
                            <AvatarFallback className="text-xs bg-orange-100">
                              {order.server
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-xs" style={{ color: "#795548" }}>
                            {order.server}
                          </span>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {order.estimatedTime}
                        </Badge>
                      </div>

                      {order.status === "Pending" && (
                        <Button size="sm" className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                          Start Preparing
                        </Button>
                      )}

                      {order.status === "Preparing" && (
                        <Button size="sm" className="w-full bg-green-600 hover:bg-green-700 text-white">
                          Mark Ready
                        </Button>
                      )}

                      {order.status === "Ready" && (
                        <Button size="sm" className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                          Mark Served
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
