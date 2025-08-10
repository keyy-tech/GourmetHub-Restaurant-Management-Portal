"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { User, Save, Camera, Mail, Phone, Calendar, MapPin, Shield, Clock, Award } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"

export default function ProfilePage() {
  const { user } = useAuth()
  const [profileData, setProfileData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    position: user?.position || "",
    bio: "Passionate about delivering exceptional dining experiences.",
    address: "123 Main Street, City, State 12345",
    emergencyContact: "(555) 987-6543",
    emergencyName: "Jane Doe",
  })

  const handleSave = () => {
    console.log("Profile saved:", profileData)
  }

  const updateField = (field: string, value: string) => {
    setProfileData((prev) => ({ ...prev, [field]: value }))
  }

  if (!user) return null

  const getRoleColor = (role: string) => {
    switch (role) {
      case "admin":
        return "bg-red-100 text-red-700"
      case "staff":
        return "bg-blue-100 text-blue-700"
      case "customer":
        return "bg-green-100 text-green-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  const achievements = [
    { title: "Employee of the Month", date: "December 2023", icon: "🏆" },
    { title: "Perfect Attendance", date: "Q4 2023", icon: "⭐" },
    { title: "Customer Service Excellence", date: "November 2023", icon: "👏" },
  ]

  const recentActivity = [
    { action: "Completed shift", time: "2 hours ago", icon: "✅" },
    { action: "Served 15 tables", time: "Today", icon: "🍽️" },
    { action: "Received 5-star review", time: "Yesterday", icon: "⭐" },
    { action: "Updated availability", time: "2 days ago", icon: "📅" },
  ]

  return (
    <div className="p-6 space-y-6" style={{ backgroundColor: "#FFF9F5", minHeight: "100vh" }}>
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold" style={{ color: "#3E2723" }}>
            My Profile
          </h1>
          <p className="text-lg mt-1" style={{ color: "#795548" }}>
            Manage your personal information and preferences
          </p>
        </div>
        <Button onClick={handleSave} className="bg-red-600 hover:bg-red-700 text-white">
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Profile Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="border-orange-200">
            <CardContent className="p-6 text-center">
              <div className="relative inline-block mb-4">
                <Avatar className="w-24 h-24">
                  <AvatarFallback
                    className={`text-2xl text-white ${user.role === "admin" ? "bg-red-600" : user.role === "staff" ? "bg-blue-600" : "bg-green-600"}`}
                  >
                    {user.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <Button
                  size="sm"
                  className="absolute -bottom-2 -right-2 rounded-full w-8 h-8 p-0 bg-red-600 hover:bg-red-700"
                >
                  <Camera className="w-4 h-4" />
                </Button>
              </div>

              <h3 className="text-xl font-bold mb-2" style={{ color: "#3E2723" }}>
                {user.name}
              </h3>

              <Badge className={`mb-3 ${getRoleColor(user.role)}`}>
                {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
              </Badge>

              {user.position && (
                <p className="text-sm mb-4" style={{ color: "#795548" }}>
                  {user.position}
                </p>
              )}

              <div className="space-y-2 text-sm" style={{ color: "#795548" }}>
                <div className="flex items-center justify-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Joined {user.joinDate}
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Shield className="w-4 h-4" />
                  {user.isActive ? "Active" : "Inactive"}
                </div>
              </div>
            </CardContent>
          </Card>

          {user.role === "staff" && (
            <Card className="border-orange-200">
              <CardHeader>
                <CardTitle className="text-lg" style={{ color: "#3E2723" }}>
                  Quick Stats
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm" style={{ color: "#795548" }}>
                    This Month
                  </span>
                  <span className="font-semibold" style={{ color: "#3E2723" }}>
                    156 orders
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm" style={{ color: "#795548" }}>
                    Rating
                  </span>
                  <span className="font-semibold" style={{ color: "#3E2723" }}>
                    4.8 ⭐
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm" style={{ color: "#795548" }}>
                    Tips Earned
                  </span>
                  <span className="font-semibold" style={{ color: "#3E2723" }}>
                    $1,245
                  </span>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          <Tabs defaultValue="personal" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="personal">Personal Info</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
              <TabsTrigger value="achievements">Achievements</TabsTrigger>
            </TabsList>

            <TabsContent value="personal" className="space-y-6">
              <Card className="border-orange-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2" style={{ color: "#3E2723" }}>
                    <User className="w-5 h-5" />
                    Personal Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={profileData.name}
                        onChange={(e) => updateField("name", e.target.value)}
                        className="border-orange-200 focus:border-red-500 focus:ring-red-500"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="position">Position</Label>
                      <Input
                        id="position"
                        value={profileData.position}
                        onChange={(e) => updateField("position", e.target.value)}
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
                        value={profileData.email}
                        onChange={(e) => updateField("email", e.target.value)}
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
                        value={profileData.phone}
                        onChange={(e) => updateField("phone", e.target.value)}
                        className="border-orange-200 focus:border-red-500 focus:ring-red-500"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="address" className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        Address
                      </Label>
                      <Input
                        id="address"
                        value={profileData.address}
                        onChange={(e) => updateField("address", e.target.value)}
                        className="border-orange-200 focus:border-red-500 focus:ring-red-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea
                      id="bio"
                      value={profileData.bio}
                      onChange={(e) => updateField("bio", e.target.value)}
                      className="border-orange-200 focus:border-red-500 focus:ring-red-500"
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-orange-200">
                <CardHeader>
                  <CardTitle style={{ color: "#3E2723" }}>Emergency Contact</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="emergencyName">Contact Name</Label>
                      <Input
                        id="emergencyName"
                        value={profileData.emergencyName}
                        onChange={(e) => updateField("emergencyName", e.target.value)}
                        className="border-orange-200 focus:border-red-500 focus:ring-red-500"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="emergencyContact">Contact Phone</Label>
                      <Input
                        id="emergencyContact"
                        value={profileData.emergencyContact}
                        onChange={(e) => updateField("emergencyContact", e.target.value)}
                        className="border-orange-200 focus:border-red-500 focus:ring-red-500"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="security" className="space-y-6">
              <Card className="border-orange-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2" style={{ color: "#3E2723" }}>
                    <Shield className="w-5 h-5" />
                    Security Settings
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="currentPassword">Current Password</Label>
                    <Input
                      id="currentPassword"
                      type="password"
                      placeholder="Enter current password"
                      className="border-orange-200 focus:border-red-500 focus:ring-red-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="newPassword">New Password</Label>
                    <Input
                      id="newPassword"
                      type="password"
                      placeholder="Enter new password"
                      className="border-orange-200 focus:border-red-500 focus:ring-red-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Confirm New Password</Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      placeholder="Confirm new password"
                      className="border-orange-200 focus:border-red-500 focus:ring-red-500"
                    />
                  </div>

                  <Button className="bg-red-600 hover:bg-red-700 text-white">Update Password</Button>
                </CardContent>
              </Card>

              <Card className="border-orange-200">
                <CardHeader>
                  <CardTitle style={{ color: "#3E2723" }}>Account Security</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div>
                      <h4 className="font-semibold text-green-700">Two-Factor Authentication</h4>
                      <p className="text-sm text-green-600">Enabled</p>
                    </div>
                    <Button
                      variant="outline"
                      className="border-green-200 text-green-700 hover:bg-green-50 bg-transparent"
                    >
                      Manage
                    </Button>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                    <div>
                      <h4 className="font-semibold" style={{ color: "#3E2723" }}>
                        Login Sessions
                      </h4>
                      <p className="text-sm" style={{ color: "#795548" }}>
                        2 active sessions
                      </p>
                    </div>
                    <Button variant="outline" className="border-orange-200 hover:bg-orange-50 bg-transparent">
                      View All
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="activity" className="space-y-6">
              <Card className="border-orange-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2" style={{ color: "#3E2723" }}>
                    <Clock className="w-5 h-5" />
                    Recent Activity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivity.map((activity, index) => (
                      <div key={index} className="flex items-center gap-4 p-3 bg-orange-50 rounded-lg">
                        <div className="text-2xl">{activity.icon}</div>
                        <div className="flex-1">
                          <p className="font-medium" style={{ color: "#3E2723" }}>
                            {activity.action}
                          </p>
                          <p className="text-sm" style={{ color: "#795548" }}>
                            {activity.time}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="achievements" className="space-y-6">
              <Card className="border-orange-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2" style={{ color: "#3E2723" }}>
                    <Award className="w-5 h-5" />
                    Achievements & Recognition
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {achievements.map((achievement, index) => (
                      <div key={index} className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="text-3xl">{achievement.icon}</div>
                          <div>
                            <h4 className="font-semibold" style={{ color: "#3E2723" }}>
                              {achievement.title}
                            </h4>
                            <p className="text-sm" style={{ color: "#795548" }}>
                              {achievement.date}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {user.role === "staff" && (
                <Card className="border-orange-200">
                  <CardHeader>
                    <CardTitle style={{ color: "#3E2723" }}>Performance Metrics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="text-center p-4 bg-blue-50 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">4.8</div>
                        <div className="text-sm" style={{ color: "#795548" }}>
                          Customer Rating
                        </div>
                      </div>
                      <div className="text-center p-4 bg-green-50 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">156</div>
                        <div className="text-sm" style={{ color: "#795548" }}>
                          Orders This Month
                        </div>
                      </div>
                      <div className="text-center p-4 bg-purple-50 rounded-lg">
                        <div className="text-2xl font-bold text-purple-600">98%</div>
                        <div className="text-sm" style={{ color: "#795548" }}>
                          Attendance Rate
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
