"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Search, Heart, Filter } from "lucide-react"
import Link from "next/link"
import { DuaCard } from "@/components/dua-card"
import { duas, duaCategories, searchDuas } from "@/lib/duas"

export default function DuasPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false)
  const [favorites, setFavorites] = useState<Set<string>>(new Set())

  const filteredDuas = useMemo(() => {
    let result = duas

    // Apply search filter
    if (searchQuery.trim()) {
      result = searchDuas(searchQuery)
    }

    // Apply category filter
    if (selectedCategory) {
      result = result.filter((dua) => dua.category === selectedCategory)
    }

    // Apply favorites filter
    if (showFavoritesOnly) {
      result = result.filter((dua) => favorites.has(dua.id))
    }

    // Add favorite status to duas
    return result.map((dua) => ({
      ...dua,
      isFavorite: favorites.has(dua.id),
    }))
  }, [searchQuery, selectedCategory, showFavoritesOnly, favorites])

  const handleToggleFavorite = (duaId: string) => {
    setFavorites((prev) => {
      const newFavorites = new Set(prev)
      if (newFavorites.has(duaId)) {
        newFavorites.delete(duaId)
      } else {
        newFavorites.add(duaId)
      }
      return newFavorites
    })
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/20">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <h1 className="text-2xl font-bold">الأدعية والأذكار</h1>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Search and Filters */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="h-5 w-5" />
                البحث والتصفية
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Search Input */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="ابحث في الأدعية..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Filter Buttons */}
              <div className="flex flex-wrap gap-2">
                <Button
                  variant={showFavoritesOnly ? "default" : "outline"}
                  size="sm"
                  onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
                >
                  <Heart className="h-4 w-4 mr-2" />
                  المفضلة ({favorites.size})
                </Button>
                <Button
                  variant={selectedCategory === null ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(null)}
                >
                  <Filter className="h-4 w-4 mr-2" />
                  الكل
                </Button>
              </div>

              {/* Category Filters */}
              <div className="flex flex-wrap gap-2">
                {duaCategories.map((category) => (
                  <Badge
                    key={category.id}
                    variant={selectedCategory === category.id ? "default" : "outline"}
                    className="cursor-pointer hover:bg-primary/10"
                    onClick={() => setSelectedCategory(selectedCategory === category.id ? null : category.id)}
                  >
                    {category.name}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Results Count */}
          <div className="text-center text-muted-foreground">
            <p>عدد الأدعية: {filteredDuas.length}</p>
          </div>

          {/* Duas Grid */}
          {filteredDuas.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
              {filteredDuas.map((dua) => (
                <DuaCard key={dua.id} dua={dua} onToggleFavorite={handleToggleFavorite} />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="text-center py-12">
                <p className="text-muted-foreground">لم يتم العثور على أدعية تطابق البحث</p>
                <Button variant="outline" className="mt-4 bg-transparent" onClick={() => setSearchQuery("")}>
                  مسح البحث
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </main>
  )
}
