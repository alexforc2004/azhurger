"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowLeft, Search, Bookmark, Star } from "lucide-react"
import Link from "next/link"
import { SurahCard } from "@/components/surah-card"
import { QuranAudioPlayer } from "@/components/quran-audio-player"
import { surahs, searchSurahs, popularSurahs } from "@/lib/quran"
import type { Surah } from "@/lib/quran"

export default function QuranPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [showBookmarksOnly, setShowBookmarksOnly] = useState(false)
  const [bookmarkedSurahs, setBookmarkedSurahs] = useState<Set<number>>(new Set([1, 112])) // Default bookmarks
  const [currentPlayingSurah, setCurrentPlayingSurah] = useState<Surah | null>(null)

  const filteredSurahs = useMemo(() => {
    let result = surahs

    // Apply search filter
    if (searchQuery.trim()) {
      result = searchSurahs(searchQuery)
    }

    // Apply bookmarks filter
    if (showBookmarksOnly) {
      result = result.filter((surah) => bookmarkedSurahs.has(surah.number))
    }

    return result
  }, [searchQuery, showBookmarksOnly, bookmarkedSurahs])

  const handleToggleBookmark = (surahNumber: number) => {
    setBookmarkedSurahs((prev) => {
      const newBookmarks = new Set(prev)
      if (newBookmarks.has(surahNumber)) {
        newBookmarks.delete(surahNumber)
      } else {
        newBookmarks.add(surahNumber)
      }
      return newBookmarks
    })
  }

  const handlePlay = (surah: Surah) => {
    setCurrentPlayingSurah(surah)
  }

  const handleSurahChange = (direction: "next" | "prev") => {
    if (!currentPlayingSurah) return

    const currentIndex = surahs.findIndex((s) => s.number === currentPlayingSurah.number)
    const newIndex = direction === "next" ? currentIndex + 1 : currentIndex - 1

    if (newIndex >= 0 && newIndex < surahs.length) {
      setCurrentPlayingSurah(surahs[newIndex])
    }
  }

  const canNavigate = currentPlayingSurah
    ? {
        prev: currentPlayingSurah.number > 1,
        next: currentPlayingSurah.number < 114,
      }
    : { prev: false, next: false }

  const popularSurahsList = surahs.filter((surah) => popularSurahs.includes(surah.number))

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
            <h1 className="text-2xl font-bold">القرآن الكريم</h1>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Search and Filters */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="h-5 w-5" />
                البحث في السور
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Search Input */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="ابحث عن سورة..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Filter Buttons */}
              <div className="flex flex-wrap gap-2">
                <Button
                  variant={showBookmarksOnly ? "default" : "outline"}
                  size="sm"
                  onClick={() => setShowBookmarksOnly(!showBookmarksOnly)}
                >
                  <Bookmark className="h-4 w-4 mr-2" />
                  المفضلة ({bookmarkedSurahs.size})
                </Button>
                <Button variant="outline" size="sm" onClick={() => setSearchQuery("")}>
                  مسح البحث
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Popular Surahs */}
          {!searchQuery && !showBookmarksOnly && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5" />
                  السور الشائعة
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {popularSurahsList.map((surah) => (
                    <SurahCard
                      key={surah.number}
                      surah={surah}
                      isBookmarked={bookmarkedSurahs.has(surah.number)}
                      onToggleBookmark={handleToggleBookmark}
                      onPlay={handlePlay}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Audio Player */}
          {currentPlayingSurah && (
            <QuranAudioPlayer surah={currentPlayingSurah} onSurahChange={handleSurahChange} canNavigate={canNavigate} />
          )}

          {/* Results Count */}
          <div className="text-center text-muted-foreground">
            <p>عدد السور: {filteredSurahs.length}</p>
          </div>

          {/* Surahs Grid */}
          {filteredSurahs.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredSurahs.map((surah) => (
                <SurahCard
                  key={surah.number}
                  surah={surah}
                  isBookmarked={bookmarkedSurahs.has(surah.number)}
                  onToggleBookmark={handleToggleBookmark}
                  onPlay={handlePlay}
                />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="text-center py-12">
                <p className="text-muted-foreground">لم يتم العثور على سور تطابق البحث</p>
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
