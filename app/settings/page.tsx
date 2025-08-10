"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { SettingsIcon, Save, Bell, CreditCard, Clock, MapPin, Phone, Mail, Globe } from "lucide-react"
import { restaurantSettings } from "@/lib/database"
import { useAuth } from "@/contexts/auth-context"

export default function SettingsPage() {
  const { user } = useAuth()
  const [settings, setSettings] = useState(restaurantSettings)

  const handleSave = () => {
    // In a real app, this would save to the database
    console.log("Settings saved:", settings)
  }

  const updateGeneralSetting = (key: string, value: string) => {
    setSettings((prev) => ({
      ...prev,
      general: { ...prev.general, [key]: value },
    }))
  }

  const updateHoursSetting = (day: string, field: string, value: string | boolean) => {
    setSettings((prev) => ({
      ...prev,
      hours: {
        ...prev.hours,
        [day]: { ...prev.hours[day as keyof typeof prev.hours], [field]: value },
      },
    }))
  }

  const updatePaymentSetting = (key: string, value: any) => {
    setSettings((prev) => ({
      ...prev,
      payment: { ...prev.payment, [key]: value },
    }))
  }

  const updateNotificationSetting = (key: string, value: boolean) => {
    setSettings((prev) => ({
      ...prev,
      notifications: { ...prev.notifications, [key]: value },
    }))
  }

  const days = [
    { key: "monday", label: "Monday" },
    { key: "tuesday", label: "Tuesday" },
    { key: "wednesday", label: "Wednesday" },
    { key: "thursday", label: "Thursday" },
    { key: "friday", label: "Friday" },
    { key: "saturday", label: "Saturday" },
    { key: "sunday", label: "Sunday" },
  ]

  return (
    <div className="p-6 space-y-6" style={{ backgroundColor: "#FFF9F5", minHeight: "100vh" }}>
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold" style={{ color: "#3E2723" }}>
            Restaurant Settings
          </h1>
          <p className="text-lg mt-1" style={{ color: "#795548" }}>
            Configure your restaurant's operational settings
          </p>
        </div>
        <Button onClick={handleSave} className="bg-red-600 hover:bg-red-700 text-white">
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </Button>
      </div>

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="hours">Operating Hours</TabsTrigger>
          <TabsTrigger value="payment">Payment</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="advanced">Advanced</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="border-orange-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2" style={{ color: "#3E2723" }}>
                  <SettingsIcon className="w-5 h-5" />
                  Restaurant Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="restaurantName">Restaurant Name</Label>
                  <Input
                    id="restaurantName"
                    value={settings.general.restaurantName}
                    onChange={(e) => updateGeneralSetting("restaurantName", e.target.value)}
                    className="border-orange-200 focus:border-red-500 focus:ring-red-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address" className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Address
                  </Label>
                  <Textarea
                    id="address"
                    value={settings.general.address}
                    onChange={(e) => updateGeneralSetting("address", e.target.value)}
                    className="border-orange-200 focus:border-red-500 focus:ring-red-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    Phone Number
                  </Label>
                  <Input
                    id="phone"
                    value={settings.general.phone}
                    onChange={(e) => updateGeneralSetting("phone", e.target.value)}
                    className="border-orange-200 focus:border-red-500 focus:ring-red-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={settings.general.email}
                    onChange={(e) => updateGeneralSetting("email", e.target.value)}
                    className="border-orange-200 focus:border-red-500 focus:ring-red-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="website" className="flex items-center gap-2">
                    <Globe className="w-4 h-4" />
                    Website
                  </Label>
                  <Input
                    id="website"
                    value={settings.general.website}
                    onChange={(e) => updateGeneralSetting("website", e.target.value)}
                    className="border-orange-200 focus:border-red-500 focus:ring-red-500"
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-200">
              <CardHeader>
                <CardTitle style={{ color: "#3E2723" }}>System Preferences</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="timezone">Timezone</Label>
                  <Select
                    value={settings.general.timezone}
                    onValueChange={(value) => updateGeneralSetting("timezone", value)}
                  >
                    <SelectTrigger className="border-orange-200">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="America/New_York">Eastern Time</SelectItem>
                      <SelectItem value="America/Chicago">Central Time</SelectItem>
                      <SelectItem value="America/Denver">Mountain Time</SelectItem>
                      <SelectItem value="America/Los_Angeles">Pacific Time</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="currency">Currency</Label>
                  <Select
                    value={settings.general.currency}
                    onValueChange={(value) => updateGeneralSetting("currency", value)}
                  >
                    <SelectTrigger className="border-orange-200">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="USD">USD - US Dollar</SelectItem>
                      <SelectItem value="EUR">EUR - Euro</SelectItem>
                      <SelectItem value="GBP">GBP - British Pound</SelectItem>
                      <SelectItem value="CAD">CAD - Canadian Dollar</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="p-4 bg-orange-50 rounded-lg">
                  <h4 className="font-semibold mb-2" style={{ color: "#3E2723" }}>
                    Quick Stats
                  </h4>
                  <div className="space-y-2 text-sm" style={{ color: "#795548" }}>
                    <div className="flex justify-between">
                      <span>Total Tables:</span>
                      <span className="font-medium">12</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Seating Capacity:</span>
                      <span className="font-medium">48 guests</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Staff Members:</span>
                      <span className="font-medium">8 active</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="hours" className="space-y-6">
          <Card className="border-orange-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2" style={{ color: "#3E2723" }}>
                <Clock className="w-5 h-5" />
                Operating Hours
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {days.map((day) => {
                  const dayHours = settings.hours[day.key as keyof typeof settings.hours]

                  return (
                    <div key={day.key} className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-24">
                          <span className="font-medium" style={{ color: "#3E2723" }}>
                            {day.label}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Switch
                            checked={!dayHours.closed}
                            onCheckedChange={(checked) => updateHoursSetting(day.key, "closed", !checked)}
                          />
                          <span className="text-sm" style={{ color: "#795548" }}>
                            {dayHours.closed ? "Closed" : "Open"}
                          </span>
                        </div>
                      </div>

                      {!dayHours.closed && (
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2">
                            <Label htmlFor={`${day.key}-open`} className="text-sm">
                              Open:
                            </Label>
                            <Input
                              id={`${day.key}-open`}
                              type="time"
                              value={dayHours.open}
                              onChange={(e) => updateHoursSetting(day.key, "open", e.target.value)}
                              className="w-32 border-orange-200"
                            />
                          </div>
                          <div className="flex items-center gap-2">
                            <Label htmlFor={`${day.key}-close`} className="text-sm">
                              Close:
                            </Label>
                            <Input
                              id={`${day.key}-close`}
                              type="time"
                              value={dayHours.close}
                              onChange={(e) => updateHoursSetting(day.key, "close", e.target.value)}
                              className="w-32 border-orange-200"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payment" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="border-orange-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2" style={{ color: "#3E2723" }}>
                  <CreditCard className="w-5 h-5" />
                  Payment Methods
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="acceptCash">Accept Cash</Label>
                    <p className="text-sm" style={{ color: "#795548" }}>
                      Allow cash payments
                    </p>
                  </div>
                  <Switch
                    id="acceptCash"
                    checked={settings.payment.acceptCash}
                    onCheckedChange={(checked) => updatePaymentSetting("acceptCash", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="acceptCard">Accept Credit Cards</Label>
                    <p className="text-sm" style={{ color: "#795548" }}>
                      Accept credit/debit cards
                    </p>
                  </div>
                  <Switch
                    id="acceptCard"
                    checked={settings.payment.acceptCard}
                    onCheckedChange={(checked) => updatePaymentSetting("acceptCard", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="acceptDigital">Digital Wallets</Label>
                    <p className="text-sm" style={{ color: "#795548" }}>
                      Apple Pay, Google Pay, etc.
                    </p>
                  </div>
                  <Switch
                    id="acceptDigital"
                    checked={settings.payment.acceptDigital}
                    onCheckedChange={(checked) => updatePaymentSetting("acceptDigital", checked)}
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="border-orange-200">
              <CardHeader>
                <CardTitle style={{ color: "#3E2723" }}>Tax & Service</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="taxRate">Tax Rate (%)</Label>
                  <Input
                    id="taxRate"
                    type="number"
                    step="0.01"
                    value={settings.payment.taxRate}
                    onChange={(e) => updatePaymentSetting("taxRate", Number.parseFloat(e.target.value))}
                    className="border-orange-200 focus:border-red-500 focus:ring-red-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="serviceCharge">Service Charge (%)</Label>
                  <Input
                    id="serviceCharge"
                    type="number"
                    step="0.01"
                    value={settings.payment.serviceCharge}
                    onChange={(e) => updatePaymentSetting("serviceCharge", Number.parseFloat(e.target.value))}
                    className="border-orange-200 focus:border-red-500 focus:ring-red-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Tip Suggestions (%)</Label>
                  <div className="grid grid-cols-4 gap-2">
                    {settings.payment.tipSuggestions.map((tip, index) => (
                      <Input
                        key={index}
                        type="number"
                        value={tip}
                        onChange={(e) => {
                          const newTips = [...settings.payment.tipSuggestions]
                          newTips[index] = Number.parseInt(e.target.value)
                          updatePaymentSetting("tipSuggestions", newTips)
                        }}
                        className="border-orange-200 focus:border-red-500 focus:ring-red-500"
                      />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card className="border-orange-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2" style={{ color: "#3E2723" }}>
                <Bell className="w-5 h-5" />
                Notification Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="emailNotifications">Email Notifications</Label>
                  <p className="text-sm" style={{ color: "#795548" }}>
                    Receive notifications via email
                  </p>
                </div>
                <Switch
                  id="emailNotifications"
                  checked={settings.notifications.emailNotifications}
                  onCheckedChange={(checked) => updateNotificationSetting("emailNotifications", checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="smsNotifications">SMS Notifications</Label>
                  <p className="text-sm" style={{ color: "#795548" }}>
                    Receive notifications via SMS
                  </p>
                </div>
                <Switch
                  id="smsNotifications"
                  checked={settings.notifications.smsNotifications}
                  onCheckedChange={(checked) => updateNotificationSetting("smsNotifications", checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="pushNotifications">Push Notifications</Label>
                  <p className="text-sm" style={{ color: "#795548" }}>
                    Browser push notifications
                  </p>
                </div>
                <Switch
                  id="pushNotifications"
                  checked={settings.notifications.pushNotifications}
                  onCheckedChange={(checked) => updateNotificationSetting("pushNotifications", checked)}
                />
              </div>

              <div className="border-t border-orange-200 pt-4 space-y-4">
                <h4 className="font-semibold" style={{ color: "#3E2723" }}>
                  Alert Types
                </h4>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="orderAlerts">Order Alerts</Label>
                    <p className="text-sm" style={{ color: "#795548" }}>
                      New orders and status changes
                    </p>
                  </div>
                  <Switch
                    id="orderAlerts"
                    checked={settings.notifications.orderAlerts}
                    onCheckedChange={(checked) => updateNotificationSetting("orderAlerts", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="reservationAlerts">Reservation Alerts</Label>
                    <p className="text-sm" style={{ color: "#795548" }}>
                      New reservations and changes
                    </p>
                  </div>
                  <Switch
                    id="reservationAlerts"
                    checked={settings.notifications.reservationAlerts}
                    onCheckedChange={(checked) => updateNotificationSetting("reservationAlerts", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="staffAlerts">Staff Alerts</Label>
                    <p className="text-sm" style={{ color: "#795548" }}>
                      Staff schedule and attendance
                    </p>
                  </div>
                  <Switch
                    id="staffAlerts"
                    checked={settings.notifications.staffAlerts}
                    onCheckedChange={(checked) => updateNotificationSetting("staffAlerts", checked)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="advanced" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="border-orange-200">
              <CardHeader>
                <CardTitle style={{ color: "#3E2723" }}>System Maintenance</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button variant="outline" className="w-full border-orange-200 hover:bg-orange-50 bg-transparent">
                  Clear Cache
                </Button>
                <Button variant="outline" className="w-full border-orange-200 hover:bg-orange-50 bg-transparent">
                  Export Data
                </Button>
                <Button variant="outline" className="w-full border-orange-200 hover:bg-orange-50 bg-transparent">
                  Import Data
                </Button>
                <Button variant="outline" className="w-full border-red-200 text-red-600 hover:bg-red-50 bg-transparent">
                  Reset Settings
                </Button>
              </CardContent>
            </Card>

            <Card className="border-orange-200">
              <CardHeader>
                <CardTitle style={{ color: "#3E2723" }}>Backup & Security</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-green-50 rounded-lg">
                  <h4 className="font-semibold text-green-700 mb-2">Last Backup</h4>
                  <p className="text-sm text-green-600">January 10, 2024 at 3:00 AM</p>
                </div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">Create Backup Now</Button>
                <Button variant="outline" className="w-full border-orange-200 hover:bg-orange-50 bg-transparent">
                  Security Settings
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
