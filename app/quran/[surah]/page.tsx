"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Play, Pause, BookOpen, Settings } from "lucide-react"
import Link from "next/link"
import { VerseCard } from "@/components/verse-card"
import { getSurahByNumber } from "@/lib/quran"
import { notFound } from "next/navigation"

interface SurahPageProps {
  params: {
    surah: string
  }
}

export default function SurahPage({ params }: SurahPageProps) {
  const surahNumber = Number.parseInt(params.surah)
  const surah = getSurahByNumber(surahNumber)
  const [bookmarkedVerses, setBookmarkedVerses] = useState<Set<string>>(new Set())
  const [isPlaying, setIsPlaying] = useState(false)

  if (!surah) {
    notFound()
  }

  const handleToggleVerseBookmark = (surahNum: number, verseNum: number) => {
    const key = `${surahNum}:${verseNum}`
    setBookmarkedVerses((prev) => {
      const newBookmarks = new Set(prev)
      if (newBookmarks.has(key)) {
        newBookmarks.delete(key)
      } else {
        newBookmarks.add(key)
      }
      return newBookmarks
    })
  }

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
    // In a real app, you'd control audio playback here
    console.log(`[v0] ${isPlaying ? "Pausing" : "Playing"} Surah ${surah.name}`)
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4">
            <Link href="/quran">
              <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/20">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div className="flex-1">
              <h1 className="text-2xl font-bold">{surah.name}</h1>
              <p className="text-primary-foreground/80">{surah.englishName}</p>
            </div>
            <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/20">
              <Settings className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Surah Info */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg">
                      {surah.number}
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-primary">{surah.name}</h2>
                      <p className="text-muted-foreground">{surah.englishName}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Badge variant="outline">{surah.verses} آية</Badge>
                    <Badge variant={surah.revelationType === "Meccan" ? "default" : "secondary"}>
                      {surah.revelationType === "Meccan" ? "مكية" : "مدنية"}
                    </Badge>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={handlePlayPause}>
                    {isPlaying ? <Pause className="h-4 w-4 mr-2" /> : <Play className="h-4 w-4 mr-2" />}
                    {isPlaying ? "إيقاف" : "تشغيل"}
                  </Button>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Verses */}
          {surah.verses_data ? (
            <div className="space-y-4">
              {surah.verses_data.map((verse) => (
                <VerseCard
                  key={verse.number}
                  verse={verse}
                  surahNumber={surah.number}
                  isBookmarked={bookmarkedVerses.has(`${surah.number}:${verse.number}`)}
                  onToggleBookmark={handleToggleVerseBookmark}
                />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="text-center py-12">
                <BookOpen className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground mb-4">آيات هذه السورة غير متوفرة حالياً</p>
                <p className="text-sm text-muted-foreground">
                  في التطبيق الكامل، ستجد جميع آيات القرآن الكريم مع التفسير والترجمة
                </p>
              </CardContent>
            </Card>
          )}

          {/* Navigation */}
          <div className="flex justify-between items-center pt-8">
            <Link href={`/quran/${surah.number - 1}`}>
              <Button variant="outline" disabled={surah.number === 1}>
                السورة السابقة
              </Button>
            </Link>
            <Link href="/quran">
              <Button variant="outline">
                <BookOpen className="h-4 w-4 mr-2" />
                فهرس السور
              </Button>
            </Link>
            <Link href={`/quran/${surah.number + 1}`}>
              <Button variant="outline" disabled={surah.number === 114}>
                السورة التالية
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
