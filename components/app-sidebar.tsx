"use client"

import type * as React from "react"
import {
  BarChart3,
  Calendar,
  ChefHat,
  CreditCard,
  Home,
  MenuIcon,
  ShoppingCart,
  Users,
  User,
  Settings,
  LogOut,
} from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import { hasPermission } from "@/lib/database"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarFooter,
} from "@/components/ui/sidebar"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

const allNavigation = [
  { title: "Dashboard", url: "/dashboard", icon: Home, permission: "dashboard" },
  { title: "Menu", url: "/menu", icon: MenuIcon, permission: "menu_view" },
  { title: "Orders", url: "/orders", icon: ShoppingCart, permission: "orders" },
  { title: "Reservations", url: "/reservations", icon: Calendar, permission: "reservations" },
  { title: "Billing", url: "/billing", icon: CreditCard, permission: "billing" },
  { title: "Reports", url: "/reports", icon: BarChart3, permission: "reports" },
  { title: "Staff", url: "/staff", icon: Users, permission: "staff_management" },
]

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { user, logout } = useAuth()

  if (!user) return null

  // Filter navigation based on user permissions
  const navigation = allNavigation.filter((item) => {
    if (user.permissions.includes("all")) return true
    return hasPermission(user, item.permission)
  })

  const getRoleColor = (role: string) => {
    switch (role) {
      case "admin":
        return "bg-red-600"
      case "staff":
        return "bg-blue-600"
      case "customer":
        return "bg-green-600"
      default:
        return "bg-gray-600"
    }
  }

  const getRoleBadgeColor = (role: string) => {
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

  return (
    <Sidebar {...props} className="border-r border-orange-100">
      <SidebarHeader className="bg-gradient-to-r from-red-600 to-red-700 text-white p-6">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild className="hover:bg-red-500/20">
              <a href="/dashboard">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-white/20 text-white">
                  <ChefHat className="size-4" />
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-semibold">GourmetHub</span>
                  <span className="text-red-100 text-sm">Restaurant Portal</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent className="bg-orange-50/30">
        {/* User Info */}
        <SidebarGroup className="p-4 border-b border-orange-100">
          <div className="flex items-center gap-3">
            <Avatar className="w-10 h-10">
              <AvatarFallback className={`text-white ${getRoleColor(user.role)}`}>
                {user.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm truncate" style={{ color: "#3E2723" }}>
                {user.name}
              </p>
              <div className="flex items-center gap-2">
                <Badge className={`text-xs ${getRoleBadgeColor(user.role)}`}>
                  {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                </Badge>
                {user.position && (
                  <span className="text-xs" style={{ color: "#795548" }}>
                    {user.position}
                  </span>
                )}
              </div>
            </div>
          </div>
        </SidebarGroup>

        {/* Navigation */}
        <SidebarGroup>
          <SidebarMenu className="gap-2 p-4">
            {navigation.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton
                  asChild
                  className="hover:bg-orange-100 hover:text-red-700 transition-all duration-300"
                >
                  <a href={item.url} className="flex items-center gap-3 font-medium text-amber-800">
                    <item.icon className="size-4" />
                    {item.title}
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-orange-100">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild className="hover:bg-orange-100 hover:text-red-700 transition-all duration-300">
              <a href="/profile" className="flex items-center gap-3 font-medium text-amber-800">
                <User className="size-4" />
                Profile
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild className="hover:bg-orange-100 hover:text-red-700 transition-all duration-300">
              <a href="/settings" className="flex items-center gap-3 font-medium text-amber-800">
                <Settings className="size-4" />
                Settings
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={logout}
              className="hover:bg-red-100 hover:text-red-700 transition-all duration-300 cursor-pointer"
            >
              <LogOut className="size-4" />
              Logout
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  )
}
