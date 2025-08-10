"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, ShoppingCart, Star, Plus, Minus } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"

export default function CustomerMenuPage() {
  const { user } = useAuth()
  const [searchTerm, setSearchTerm] = useState("")
  const [cart, setCart] = useState<any[]>([])
  const [selectedCategory, setSelectedCategory] = useState("all")

  const menuItems = [
    {
      id: "item1",
      name: "Gourmet Cheeseburger",
      description: "Angus beef with cheddar, lettuce, and special sauce",
      price: 12.99,
      image: "/gourmet-cheeseburger.png",
      category: "main",
      rating: 4.8,
      popular: true,
    },
    {
      id: "item2",
      name: "Fresh Lemonade",
      description: "Homemade with organic lemons and mint",
      price: 4.99,
      image: "/fresh-mint-lemonade.png",
      category: "beverages",
      rating: 4.6,
      popular: true,
    },
    {
      id: "item3",
      name: "Chocolate Lava Cake",
      description: "Warm chocolate cake with molten center and vanilla ice cream",
      price: 8.99,
      image: "/chocolate-lava-cake.png",
      category: "desserts",
      rating: 4.9,
    },
  ]

  const addToCart = (item: any) => {
    const existingItem = cart.find((cartItem) => cartItem.id === item.id)
    if (existingItem) {
      setCart(
        cart.map((cartItem) => (cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem)),
      )
    } else {
      setCart([...cart, { ...item, quantity: 1 }])
    }
  }

  const removeFromCart = (itemId: string) => {
    setCart(cart.filter((item) => item.id !== itemId))
  }

  const updateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity === 0) {
      removeFromCart(itemId)
    } else {
      setCart(cart.map((item) => (item.id === itemId ? { ...item, quantity: newQuantity } : item)))
    }
  }

  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0)

  if (!user || user.role !== "customer") {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#FFF9F5" }}>
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4" style={{ color: "#3E2723" }}>
            Customer Access Only
          </h1>
          <p style={{ color: "#795548" }}>This page is only available for customers.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#FFF9F5" }}>
      <div className="container mx-auto p-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "#3E2723" }}>
            GourmetHub Menu
          </h1>
          <p className="text-lg" style={{ color: "#795548" }}>
            Welcome, {user.name}! Order your favorite dishes
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Menu Items */}
          <div className="lg:col-span-3">
            {/* Search */}
            <div className="mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search menu items..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 border-orange-200 focus:border-red-500 focus:ring-red-500"
                />
              </div>
            </div>

            {/* Menu Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {menuItems.map((item) => (
                <Card key={item.id} className="border-orange-200 hover:shadow-lg transition-all duration-300">
                  <div className="relative">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    {item.popular && (
                      <Badge className="absolute top-3 right-3 bg-red-600 text-white">
                        <Star className="w-3 h-3 mr-1" />
                        Popular
                      </Badge>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-lg" style={{ color: "#3E2723" }}>
                        {item.name}
                      </h3>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{item.rating}</span>
                      </div>
                    </div>
                    <p className="text-sm mb-3" style={{ color: "#795548" }}>
                      {item.description}
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-xl font-bold" style={{ color: "#3E2723" }}>
                        ${item.price}
                      </span>
                      <Button onClick={() => addToCart(item)} className="bg-red-600 hover:bg-red-700 text-white">
                        <Plus className="w-4 h-4 mr-1" />
                        Add to Cart
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Shopping Cart Sidebar */}
          <div className="lg:col-span-1">
            <Card className="border-orange-200 sticky top-6">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-4">
                  <ShoppingCart className="w-5 h-5" style={{ color: "#3E2723" }} />
                  <h3 className="font-semibold text-lg" style={{ color: "#3E2723" }}>
                    Your Order
                  </h3>
                  <Badge className="ml-auto">{cart.length}</Badge>
                </div>

                {cart.length === 0 ? (
                  <p className="text-center py-8" style={{ color: "#795548" }}>
                    Your cart is empty
                  </p>
                ) : (
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                        <div className="flex-1">
                          <h4 className="font-medium text-sm" style={{ color: "#3E2723" }}>
                            {item.name}
                          </h4>
                          <p className="text-sm" style={{ color: "#795548" }}>
                            ${item.price} each
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 p-0"
                          >
                            <Minus className="w-3 h-3" />
                          </Button>
                          <span className="w-8 text-center font-medium">{item.quantity}</span>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 p-0"
                          >
                            <Plus className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    ))}

                    <div className="border-t border-orange-200 pt-4">
                      <div className="flex justify-between items-center mb-4">
                        <span className="font-semibold text-lg" style={{ color: "#3E2723" }}>
                          Total:
                        </span>
                        <span className="font-bold text-xl" style={{ color: "#3E2723" }}>
                          ${cartTotal.toFixed(2)}
                        </span>
                      </div>
                      <Button className="w-full bg-red-600 hover:bg-red-700 text-white">Place Order</Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
