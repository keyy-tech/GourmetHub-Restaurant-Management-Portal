"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BarChart3, TrendingUp, Download } from "lucide-react"
import { salesData } from "@/lib/database"
import { useAuth } from "@/contexts/auth-context"

export default function ReportsPage() {
  const { user } = useAuth()
  const [selectedPeriod, setSelectedPeriod] = useState("week")

  const totalRevenue = salesData.reduce((sum, day) => sum + day.revenue, 0)
  const totalOrders = salesData.reduce((sum, day) => sum + day.orders, 0)
  const totalCustomers = salesData.reduce((sum, day) => sum + day.customers, 0)
  const avgOrderValue = totalRevenue / totalOrders

  const topMenuItems = [
    { name: "Gourmet Cheeseburger", orders: 45, revenue: 584.55 },
    { name: "Grilled Salmon", orders: 32, revenue: 607.68 },
    { name: "Margherita Pizza", orders: 28, revenue: 335.72 },
    { name: "Caesar Salad", orders: 25, revenue: 224.75 },
    { name: "Chocolate Lava Cake", orders: 22, revenue: 197.78 },
  ]

  const staffPerformance = [
    { name: "Emily Davis", orders: 156, revenue: 3245.67, rating: 4.9 },
    { name: "Marco Rodriguez", orders: 0, revenue: 0, rating: 4.8 },
    { name: "David Wilson", orders: 89, revenue: 1876.43, rating: 4.7 },
  ]

  return (
    <div className="p-6 space-y-6" style={{ backgroundColor: "#FFF9F5", minHeight: "100vh" }}>
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold" style={{ color: "#3E2723" }}>
            Analytics & Reports
          </h1>
          <p className="text-lg mt-1" style={{ color: "#795548" }}>
            Business insights and performance analytics
          </p>
        </div>
        <div className="flex gap-3">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-48 border-orange-200">
              <SelectValue placeholder="Select period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="quarter">This Quarter</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="border-orange-300 text-orange-700 hover:bg-orange-50 bg-transparent">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="sales">Sales</TabsTrigger>
          <TabsTrigger value="menu">Menu Analysis</TabsTrigger>
          <TabsTrigger value="staff">Staff Performance</TabsTrigger>
          <TabsTrigger value="customers">Customers</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="border-orange-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium" style={{ color: "#795548" }}>
                      Total Revenue
                    </p>
                    <p className="text-2xl font-bold mt-2" style={{ color: "#3E2723" }}>
                      ${totalRevenue.toLocaleString()}
                    </p>
                    <p className="text-sm text-green-600">+15.3% vs last period</p>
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
                      Total Orders
                    </p>
                    <p className="text-2xl font-bold mt-2" style={{ color: "#3E2723" }}>
                      {totalOrders.toLocaleString()}
                    </p>
                    <p className="text-sm text-green-600">+8.7% vs last period</p>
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
                      Avg Order Value
                    </p>
                    <p className="text-2xl font-bold mt-2" style={{ color: "#3E2723" }}>
                      ${avgOrderValue.toFixed(2)}
                    </p>
                    <p className="text-sm text-green-600">+6.2% vs last period</p>
                  </div>
                  <div className="text-3xl p-3 rounded-full bg-purple-50">💳</div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium" style={{ color: "#795548" }}>
                      Total Customers
                    </p>
                    <p className="text-2xl font-bold mt-2" style={{ color: "#3E2723" }}>
                      {totalCustomers.toLocaleString()}
                    </p>
                    <p className="text-sm text-green-600">+12.1% vs last period</p>
                  </div>
                  <div className="text-3xl p-3 rounded-full bg-yellow-50">👥</div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="border-orange-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2" style={{ color: "#3E2723" }}>
                  <BarChart3 className="w-5 h-5" />
                  Daily Revenue Trend
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {salesData.map((day, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-sm" style={{ color: "#795548" }}>
                        {new Date(day.date).toLocaleDateString("en-US", {
                          weekday: "short",
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                      <div className="flex items-center gap-3">
                        <div className="w-32 bg-orange-100 rounded-full h-2">
                          <div
                            className="bg-red-600 h-2 rounded-full"
                            style={{ width: `${(day.revenue / Math.max(...salesData.map((d) => d.revenue))) * 100}%` }}
                          />
                        </div>
                        <span className="font-semibold text-sm" style={{ color: "#3E2723" }}>
                          ${day.revenue.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2" style={{ color: "#3E2723" }}>
                  <TrendingUp className="w-5 h-5" />
                  Performance Metrics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span style={{ color: "#795548" }}>Customer Satisfaction</span>
                      <span className="font-bold" style={{ color: "#3E2723" }}>
                        4.8/5
                      </span>
                    </div>
                    <div className="w-full bg-orange-100 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{ width: "96%" }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span style={{ color: "#795548" }}>Table Turnover Rate</span>
                      <span className="font-bold" style={{ color: "#3E2723" }}>
                        2.3x
                      </span>
                    </div>
                    <div className="w-full bg-orange-100 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: "77%" }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span style={{ color: "#795548" }}>Order Accuracy</span>
                      <span className="font-bold" style={{ color: "#3E2723" }}>
                        98.5%
                      </span>
                    </div>
                    <div className="w-full bg-orange-100 rounded-full h-2">
                      <div className="bg-purple-600 h-2 rounded-full" style={{ width: "98.5%" }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span style={{ color: "#795548" }}>Average Wait Time</span>
                      <span className="font-bold" style={{ color: "#3E2723" }}>
                        12 min
                      </span>
                    </div>
                    <div className="w-full bg-orange-100 rounded-full h-2">
                      <div className="bg-yellow-600 h-2 rounded-full" style={{ width: "60%" }} />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="sales" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="border-orange-200">
              <CardHeader>
                <CardTitle style={{ color: "#3E2723" }}>Sales by Time</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { time: "11:00-14:00", label: "Lunch", sales: 3245.67, percentage: 35 },
                    { time: "14:00-17:00", label: "Afternoon", sales: 1876.43, percentage: 20 },
                    { time: "17:00-21:00", label: "Dinner", sales: 4123.89, percentage: 45 },
                  ].map((period, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium" style={{ color: "#3E2723" }}>
                          {period.label}
                        </span>
                        <span className="text-sm" style={{ color: "#795548" }}>
                          ${period.sales.toLocaleString()}
                        </span>
                      </div>
                      <div className="w-full bg-orange-100 rounded-full h-2">
                        <div className="bg-red-600 h-2 rounded-full" style={{ width: `${period.percentage}%` }} />
                      </div>
                      <div className="flex justify-between text-xs" style={{ color: "#795548" }}>
                        <span>{period.time}</span>
                        <span>{period.percentage}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-200">
              <CardHeader>
                <CardTitle style={{ color: "#3E2723" }}>Payment Methods</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { method: "Credit Card", amount: 5234.56, percentage: 60, color: "bg-blue-600" },
                    { method: "Cash", amount: 2345.67, percentage: 27, color: "bg-green-600" },
                    { method: "Digital Wallet", amount: 1134.23, percentage: 13, color: "bg-purple-600" },
                  ].map((payment, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium" style={{ color: "#3E2723" }}>
                          {payment.method}
                        </span>
                        <span className="text-sm" style={{ color: "#795548" }}>
                          ${payment.amount.toLocaleString()}
                        </span>
                      </div>
                      <div className="w-full bg-orange-100 rounded-full h-2">
                        <div
                          className={`${payment.color} h-2 rounded-full`}
                          style={{ width: `${payment.percentage}%` }}
                        />
                      </div>
                      <div className="text-right text-xs" style={{ color: "#795548" }}>
                        {payment.percentage}%
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-200">
              <CardHeader>
                <CardTitle style={{ color: "#3E2723" }}>Monthly Comparison</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { month: "December", revenue: 45234.56, growth: 15.3 },
                    { month: "November", revenue: 39234.23, growth: 8.7 },
                    { month: "October", revenue: 36123.45, growth: -2.1 },
                  ].map((month, index) => (
                    <div key={index} className="p-3 bg-orange-50 rounded-lg">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-medium" style={{ color: "#3E2723" }}>
                          {month.month}
                        </span>
                        <span className={`text-sm ${month.growth > 0 ? "text-green-600" : "text-red-600"}`}>
                          {month.growth > 0 ? "+" : ""}
                          {month.growth}%
                        </span>
                      </div>
                      <div className="text-lg font-bold" style={{ color: "#3E2723" }}>
                        ${month.revenue.toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="menu" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="border-orange-200">
              <CardHeader>
                <CardTitle style={{ color: "#3E2723" }}>Top Selling Items</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topMenuItems.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center font-bold">
                          {index + 1}
                        </div>
                        <div>
                          <h4 className="font-semibold" style={{ color: "#3E2723" }}>
                            {item.name}
                          </h4>
                          <p className="text-sm" style={{ color: "#795548" }}>
                            {item.orders} orders
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold" style={{ color: "#3E2723" }}>
                          ${item.revenue.toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-200">
              <CardHeader>
                <CardTitle style={{ color: "#3E2723" }}>Category Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { category: "Main Course", revenue: 4567.89, orders: 156, color: "bg-red-600" },
                    { category: "Beverages", revenue: 2345.67, orders: 234, color: "bg-blue-600" },
                    { category: "Desserts", revenue: 1234.56, orders: 89, color: "bg-purple-600" },
                    { category: "Appetizers", revenue: 987.65, orders: 67, color: "bg-green-600" },
                  ].map((category, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium" style={{ color: "#3E2723" }}>
                          {category.category}
                        </span>
                        <span className="text-sm" style={{ color: "#795548" }}>
                          ${category.revenue.toLocaleString()}
                        </span>
                      </div>
                      <div className="w-full bg-orange-100 rounded-full h-2">
                        <div
                          className={`${category.color} h-2 rounded-full`}
                          style={{ width: `${(category.revenue / 4567.89) * 100}%` }}
                        />
                      </div>
                      <div className="text-right text-xs" style={{ color: "#795548" }}>
                        {category.orders} orders
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="staff" className="space-y-6">
          <Card className="border-orange-200">
            <CardHeader>
              <CardTitle style={{ color: "#3E2723" }}>Staff Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {staffPerformance.map((staff, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="font-bold text-blue-700">
                          {staff.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </span>
                      </div>
                      <div>
                        <h4 className="font-semibold" style={{ color: "#3E2723" }}>
                          {staff.name}
                        </h4>
                        <div className="flex items-center gap-4 text-sm" style={{ color: "#795548" }}>
                          <span>{staff.orders} orders served</span>
                          <span>⭐ {staff.rating} rating</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg" style={{ color: "#3E2723" }}>
                        ${staff.revenue.toLocaleString()}
                      </p>
                      <p className="text-sm" style={{ color: "#795548" }}>
                        Revenue generated
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="customers" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-orange-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium" style={{ color: "#795548" }}>
                      New Customers
                    </p>
                    <p className="text-2xl font-bold mt-2" style={{ color: "#3E2723" }}>
                      47
                    </p>
                    <p className="text-sm text-green-600">This month</p>
                  </div>
                  <div className="text-3xl p-3 rounded-full bg-green-50">👋</div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium" style={{ color: "#795548" }}>
                      Returning Customers
                    </p>
                    <p className="text-2xl font-bold mt-2" style={{ color: "#3E2723" }}>
                      156
                    </p>
                    <p className="text-sm text-blue-600">67% return rate</p>
                  </div>
                  <div className="text-3xl p-3 rounded-full bg-blue-50">🔄</div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium" style={{ color: "#795548" }}>
                      Avg Visit Frequency
                    </p>
                    <p className="text-2xl font-bold mt-2" style={{ color: "#3E2723" }}>
                      2.3x
                    </p>
                    <p className="text-sm" style={{ color: "#795548" }}>
                      Per month
                    </p>
                  </div>
                  <div className="text-3xl p-3 rounded-full bg-purple-50">📊</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
