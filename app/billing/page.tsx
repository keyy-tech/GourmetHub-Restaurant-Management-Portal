"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Plus, CreditCard, DollarSign, Receipt, TrendingUp, Download, Eye, Printer } from "lucide-react"
import { bills } from "@/lib/database"
import { useAuth } from "@/contexts/auth-context"

export default function BillingPage() {
  const { user } = useAuth()
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedPeriod, setSelectedPeriod] = useState("today")

  const paymentMethods = {
    credit_card: { name: "Credit Card", icon: "💳", color: "bg-blue-100 text-blue-700" },
    cash: { name: "Cash", icon: "💵", color: "bg-green-100 text-green-700" },
    digital: { name: "Digital Wallet", icon: "📱", color: "bg-purple-100 text-purple-700" },
  }

  const todayTotal = bills.reduce((sum, bill) => sum + bill.total, 0)
  const todayTax = bills.reduce((sum, bill) => sum + bill.tax, 0)
  const todayTips = bills.reduce((sum, bill) => sum + bill.tip, 0)

  return (
    <div className="p-6 space-y-6" style={{ backgroundColor: "#FFF9F5", minHeight: "100vh" }}>
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold" style={{ color: "#3E2723" }}>
            Billing & Payments
          </h1>
          <p className="text-lg mt-1" style={{ color: "#795548" }}>
            Manage transactions, payments, and financial records
          </p>
        </div>
        <div className="flex gap-3">
          <Button className="bg-red-600 hover:bg-red-700 text-white">
            <Plus className="w-4 h-4 mr-2" />
            New Bill
          </Button>
          <Button variant="outline" className="border-orange-300 text-orange-700 hover:bg-orange-50 bg-transparent">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      <Tabs defaultValue="transactions" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
          <TabsTrigger value="pos">Point of Sale</TabsTrigger>
          <TabsTrigger value="reports">Financial Reports</TabsTrigger>
          <TabsTrigger value="settings">Payment Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="transactions" className="space-y-6">
          {/* Financial Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="border-orange-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium" style={{ color: "#795548" }}>
                      Today's Revenue
                    </p>
                    <p className="text-2xl font-bold mt-2" style={{ color: "#3E2723" }}>
                      ${todayTotal.toFixed(2)}
                    </p>
                    <p className="text-sm text-green-600">+12% from yesterday</p>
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
                      Total Transactions
                    </p>
                    <p className="text-2xl font-bold mt-2" style={{ color: "#3E2723" }}>
                      {bills.length}
                    </p>
                    <p className="text-sm" style={{ color: "#795548" }}>
                      Today
                    </p>
                  </div>
                  <div className="text-3xl p-3 rounded-full bg-blue-50">📊</div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium" style={{ color: "#795548" }}>
                      Tax Collected
                    </p>
                    <p className="text-2xl font-bold mt-2" style={{ color: "#3E2723" }}>
                      ${todayTax.toFixed(2)}
                    </p>
                    <p className="text-sm" style={{ color: "#795548" }}>
                      8.25% rate
                    </p>
                  </div>
                  <div className="text-3xl p-3 rounded-full bg-yellow-50">🏛️</div>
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
                      ${todayTips.toFixed(2)}
                    </p>
                    <p className="text-sm text-green-600">Staff earnings</p>
                  </div>
                  <div className="text-3xl p-3 rounded-full bg-purple-50">💝</div>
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
                  placeholder="Search transactions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 border-orange-200 focus:border-red-500 focus:ring-red-500"
                />
              </div>
            </div>
            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger className="w-48 border-orange-200">
                <SelectValue placeholder="Select period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
                <SelectItem value="year">This Year</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Transactions List */}
          <div className="space-y-4">
            {bills.map((bill) => {
              const paymentMethod = paymentMethods[bill.paymentMethod as keyof typeof paymentMethods]

              return (
                <Card key={bill.id} className="border-orange-200 hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                          <Receipt className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg" style={{ color: "#3E2723" }}>
                            Bill {bill.id}
                          </h3>
                          <div className="flex items-center gap-4 text-sm" style={{ color: "#795548" }}>
                            <span>{bill.customerName}</span>
                            <span>{bill.table}</span>
                            <span>
                              {bill.date} at {bill.time}
                            </span>
                            <span>Server: {bill.serverName}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="font-bold text-xl" style={{ color: "#3E2723" }}>
                            ${bill.total.toFixed(2)}
                          </p>
                          <div className="flex items-center gap-2">
                            <Badge className={paymentMethod.color}>
                              {paymentMethod.icon} {paymentMethod.name}
                            </Badge>
                            <Badge className="bg-green-100 text-green-700">{bill.paymentStatus}</Badge>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-orange-200 hover:bg-orange-50 bg-transparent"
                          >
                            <Eye className="w-3 h-3 mr-1" />
                            View
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-blue-200 text-blue-600 hover:bg-blue-50 bg-transparent"
                          >
                            <Printer className="w-3 h-3 mr-1" />
                            Print
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Bill Details */}
                    <div className="mt-4 p-4 bg-orange-50 rounded-lg">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="font-medium" style={{ color: "#795548" }}>
                            Subtotal:
                          </span>
                          <span className="ml-2" style={{ color: "#3E2723" }}>
                            ${bill.subtotal.toFixed(2)}
                          </span>
                        </div>
                        <div>
                          <span className="font-medium" style={{ color: "#795548" }}>
                            Tax:
                          </span>
                          <span className="ml-2" style={{ color: "#3E2723" }}>
                            ${bill.tax.toFixed(2)}
                          </span>
                        </div>
                        <div>
                          <span className="font-medium" style={{ color: "#795548" }}>
                            Tip:
                          </span>
                          <span className="ml-2" style={{ color: "#3E2723" }}>
                            ${bill.tip.toFixed(2)}
                          </span>
                        </div>
                        <div>
                          <span className="font-medium" style={{ color: "#795548" }}>
                            Items:
                          </span>
                          <span className="ml-2" style={{ color: "#3E2723" }}>
                            {bill.items.length}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="pos" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* POS Interface */}
            <div className="lg:col-span-2">
              <Card className="border-orange-200">
                <CardHeader>
                  <CardTitle style={{ color: "#3E2723" }}>Point of Sale Terminal</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-3 gap-3">
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((num) => (
                        <Button key={num} variant="outline" className="h-12 text-lg border-orange-200 bg-transparent">
                          {num}
                        </Button>
                      ))}
                      <Button variant="outline" className="h-12 border-orange-200 bg-transparent">
                        Clear
                      </Button>
                      <Button variant="outline" className="h-12 border-orange-200 bg-transparent">
                        Enter
                      </Button>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mt-6">
                      <Button className="h-12 bg-green-600 hover:bg-green-700 text-white">
                        <CreditCard className="w-4 h-4 mr-2" />
                        Card Payment
                      </Button>
                      <Button className="h-12 bg-blue-600 hover:bg-blue-700 text-white">
                        <DollarSign className="w-4 h-4 mr-2" />
                        Cash Payment
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Current Transaction */}
            <Card className="border-orange-200">
              <CardHeader>
                <CardTitle style={{ color: "#3E2723" }}>Current Transaction</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center p-4 bg-orange-50 rounded-lg">
                    <p className="text-sm" style={{ color: "#795548" }}>
                      Total Amount
                    </p>
                    <p className="text-3xl font-bold" style={{ color: "#3E2723" }}>
                      $0.00
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span style={{ color: "#795548" }}>Subtotal:</span>
                      <span style={{ color: "#3E2723" }}>$0.00</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span style={{ color: "#795548" }}>Tax (8.25%):</span>
                      <span style={{ color: "#3E2723" }}>$0.00</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span style={{ color: "#795548" }}>Tip:</span>
                      <span style={{ color: "#3E2723" }}>$0.00</span>
                    </div>
                  </div>

                  <Button className="w-full bg-red-600 hover:bg-red-700 text-white">Process Payment</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="reports" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-orange-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2" style={{ color: "#3E2723" }}>
                  <TrendingUp className="w-5 h-5" />
                  Daily Sales Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span style={{ color: "#795548" }}>Gross Sales</span>
                    <span className="font-bold" style={{ color: "#3E2723" }}>
                      ${todayTotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span style={{ color: "#795548" }}>Tax Collected</span>
                    <span className="font-bold" style={{ color: "#3E2723" }}>
                      ${todayTax.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span style={{ color: "#795548" }}>Tips</span>
                    <span className="font-bold" style={{ color: "#3E2723" }}>
                      ${todayTips.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center border-t border-orange-200 pt-2">
                    <span className="font-semibold" style={{ color: "#3E2723" }}>
                      Net Sales
                    </span>
                    <span className="font-bold text-lg" style={{ color: "#3E2723" }}>
                      ${(todayTotal - todayTax).toFixed(2)}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2" style={{ color: "#3E2723" }}>
                  <CreditCard className="w-5 h-5" />
                  Payment Methods
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(paymentMethods).map(([key, method]) => {
                    const count = bills.filter((b) => b.paymentMethod === key).length
                    const total = bills.filter((b) => b.paymentMethod === key).reduce((sum, b) => sum + b.total, 0)

                    return (
                      <div key={key} className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{method.icon}</span>
                          <span style={{ color: "#795548" }}>{method.name}</span>
                        </div>
                        <div className="text-right">
                          <p className="font-bold" style={{ color: "#3E2723" }}>
                            ${total.toFixed(2)}
                          </p>
                          <p className="text-sm" style={{ color: "#795548" }}>
                            {count} transactions
                          </p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-orange-200">
              <CardHeader>
                <CardTitle style={{ color: "#3E2723" }}>Payment Methods</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span style={{ color: "#795548" }}>Accept Cash</span>
                  <Badge className="bg-green-100 text-green-700">Enabled</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span style={{ color: "#795548" }}>Accept Credit Cards</span>
                  <Badge className="bg-green-100 text-green-700">Enabled</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span style={{ color: "#795548" }}>Digital Wallets</span>
                  <Badge className="bg-green-100 text-green-700">Enabled</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-200">
              <CardHeader>
                <CardTitle style={{ color: "#3E2723" }}>Tax & Service</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span style={{ color: "#795548" }}>Tax Rate</span>
                  <span className="font-bold" style={{ color: "#3E2723" }}>
                    8.25%
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span style={{ color: "#795548" }}>Service Charge</span>
                  <span className="font-bold" style={{ color: "#3E2723" }}>
                    0%
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span style={{ color: "#795548" }}>Tip Suggestions</span>
                  <span className="font-bold" style={{ color: "#3E2723" }}>
                    15%, 18%, 20%, 25%
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
