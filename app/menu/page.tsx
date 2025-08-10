"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Plus, Edit, Trash2, Star, Coffee, UtensilsCrossed, Cake, Leaf } from "lucide-react"

export default function MenuPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [sortBy, setSortBy] = useState("popular")

  const categories = [
    { name: "All Items", value: "all", icon: UtensilsCrossed },
    { name: "Beverages", value: "beverages", icon: Coffee },
    { name: "Main Course", value: "main", icon: UtensilsCrossed },
    { name: "Desserts", value: "desserts", icon: Cake },
    { name: "Vegan", value: "vegan", icon: Leaf, badge: "New" },
  ]

  const menuItems = [
    {
      id: "item1",
      name: "Gourmet Cheeseburger",
      description: "Angus beef with cheddar, lettuce, and special sauce",
      price: 12.99,
      image: "/gourmet-cheeseburger.png",
      category: "main",
      popular: true,
      vegetarian: false,
      allergens: ["dairy", "gluten"],
      rating: 4.8,
    },
    {
      id: "item2",
      name: "Fresh Lemonade",
      description: "Homemade with organic lemons and mint",
      price: 4.99,
      image: "/fresh-mint-lemonade.png",
      category: "beverages",
      popular: true,
      vegetarian: true,
      allergens: [],
      rating: 4.6,
    },
    {
      id: "item3",
      name: "Chocolate Lava Cake",
      description: "Warm chocolate cake with molten center and vanilla ice cream",
      price: 8.99,
      image: "/chocolate-lava-cake.png",
      category: "desserts",
      popular: false,
      vegetarian: true,
      allergens: ["dairy", "eggs", "gluten"],
      rating: 4.9,
    },
    {
      id: "item4",
      name: "Quinoa Buddha Bowl",
      description: "Quinoa, roasted vegetables, avocado, and tahini dressing",
      price: 14.99,
      image: "/quinoa-buddha-bowl-vegan.png",
      category: "vegan",
      popular: false,
      vegetarian: true,
      allergens: [],
      rating: 4.7,
    },
    {
      id: "item5",
      name: "Grilled Salmon",
      description: "Atlantic salmon with herb butter and seasonal vegetables",
      price: 18.99,
      image: "/grilled-salmon-vegetables.png",
      category: "main",
      popular: true,
      vegetarian: false,
      allergens: ["fish"],
      rating: 4.8,
    },
    {
      id: "item6",
      name: "Craft Beer Selection",
      description: "Local brewery selection - IPA, Lager, or Wheat",
      price: 6.99,
      image: "/craft-beer-selection.png",
      category: "beverages",
      popular: false,
      vegetarian: true,
      allergens: ["gluten"],
      rating: 4.5,
    },
  ]

  const filteredItems = menuItems.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="p-6 space-y-6" style={{ backgroundColor: "#FFF9F5", minHeight: "100vh" }}>
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold" style={{ color: "#3E2723" }}>
            Restaurant Menu
          </h1>
          <p className="text-lg mt-1" style={{ color: "#795548" }}>
            Manage your menu items and categories
          </p>
        </div>
        <Button className="bg-red-600 hover:bg-red-700 text-white">
          <Plus className="w-4 h-4 mr-2" />
          Add Menu Item
        </Button>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1">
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
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-48 border-orange-200">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="popular">Popular</SelectItem>
            <SelectItem value="price-low">Price: Low to High</SelectItem>
            <SelectItem value="price-high">Price: High to Low</SelectItem>
            <SelectItem value="name">Name A-Z</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-3">
        {categories.map((category) => (
          <Button
            key={category.value}
            variant={selectedCategory === category.value ? "default" : "outline"}
            className={`flex items-center gap-2 ${
              selectedCategory === category.value
                ? "bg-red-600 hover:bg-red-700 text-white"
                : "border-orange-200 text-amber-700 hover:bg-orange-50"
            }`}
            onClick={() => setSelectedCategory(category.value)}
          >
            <category.icon className="w-4 h-4" />
            {category.name}
            {category.badge && <Badge className="ml-1 bg-green-600 text-white text-xs">{category.badge}</Badge>}
          </Button>
        ))}
      </div>

      {/* Menu Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <Card
            key={item.id}
            className="border-orange-200 hover:shadow-xl transition-all duration-300 hover:scale-105 overflow-hidden"
          >
            <div className="relative">
              <img src={item.image || "/placeholder.svg"} alt={item.name} className="w-full h-48 object-cover" />
              <div className="absolute top-3 right-3 flex gap-2">
                {item.popular && (
                  <Badge className="bg-red-600 text-white flex items-center gap-1">
                    <Star className="w-3 h-3" />
                    Popular
                  </Badge>
                )}
                {item.vegetarian && (
                  <Badge className="bg-green-600 text-white">
                    <Leaf className="w-3 h-3" />
                  </Badge>
                )}
              </div>
              <div className="absolute bottom-3 left-3 bg-white/90 px-2 py-1 rounded-full">
                <span className="font-bold text-lg" style={{ color: "#3E2723" }}>
                  ${item.price}
                </span>
              </div>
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

              {item.allergens.length > 0 && (
                <div className="mb-3">
                  <p className="text-xs font-medium mb-1" style={{ color: "#795548" }}>
                    Contains:
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {item.allergens.map((allergen) => (
                      <Badge key={allergen} variant="outline" className="text-xs">
                        {allergen}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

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

      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6">
        <Button
          size="lg"
          className="rounded-full w-14 h-14 bg-red-600 hover:bg-red-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <Plus className="w-6 h-6" />
        </Button>
      </div>
    </div>
  )
}
