import { PrayerTimesCard } from "@/components/prayer-times-card"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { BookOpen, Heart, Volume2, Navigation } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground py-6">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl font-bold mb-2">تطبيق الأذان المغربي</h1>
          <p className="text-primary-foreground/80">Moroccan Prayer App</p>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Prayer Times Section */}
          <div className="space-y-6">
            <PrayerTimesCard />
          </div>

          {/* Quick Actions */}
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold text-center mb-6 text-primary">الخدمات الإسلامية</h2>
                <div className="grid grid-cols-2 gap-4">
                  <Link href="/adhan">
                    <Button
                      variant="outline"
                      size="lg"
                      className="h-24 flex-col gap-2 border-primary/20 hover:bg-primary/10 bg-transparent w-full"
                    >
                      <Volume2 className="h-8 w-8 text-primary" />
                      <span className="text-sm font-semibold">الأذان</span>
                    </Button>
                  </Link>

                  <Link href="/duas">
                    <Button
                      variant="outline"
                      size="lg"
                      className="h-24 flex-col gap-2 border-primary/20 hover:bg-primary/10 bg-transparent w-full"
                    >
                      <Heart className="h-8 w-8 text-primary" />
                      <span className="text-sm font-semibold">الأدعية</span>
                    </Button>
                  </Link>

                  <Link href="/quran">
                    <Button
                      variant="outline"
                      size="lg"
                      className="h-24 flex-col gap-2 border-primary/20 hover:bg-primary/10 bg-transparent w-full"
                    >
                      <BookOpen className="h-8 w-8 text-primary" />
                      <span className="text-sm font-semibold">القرآن</span>
                    </Button>
                  </Link>

                  <Link href="/qibla">
                    <Button
                      variant="outline"
                      size="lg"
                      className="h-24 flex-col gap-2 border-primary/20 hover:bg-primary/10 bg-transparent w-full"
                    >
                      <Navigation className="h-8 w-8 text-primary" />
                      <span className="text-sm font-semibold">القبلة</span>
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Islamic Quote */}
            <Card className="bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
              <CardContent className="p-6 text-center">
                <p className="text-lg font-semibold text-primary mb-2 leading-relaxed">
                  "وَأَقِمِ الصَّلَاةَ طَرَفَيِ النَّهَارِ وَزُلَفًا مِّنَ اللَّيْلِ"
                </p>
                <p className="text-sm text-muted-foreground">
                  "And establish prayer at the two ends of the day and at the approach of the night"
                </p>
                <p className="text-xs text-muted-foreground mt-2">- سورة هود، آية 114</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  )
}
