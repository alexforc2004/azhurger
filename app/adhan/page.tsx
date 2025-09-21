import { AdhanPlayer } from "@/components/adhan-player"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Bell, Settings } from "lucide-react"
import Link from "next/link"

export default function AdhanPage() {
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
            <h1 className="text-2xl font-bold">الأذان</h1>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto space-y-8">
          {/* Current Adhan Player */}
          <AdhanPlayer prayerName="Maghrib" arabicName="المغرب" />

          {/* Notification Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                إعدادات التنبيهات
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                <div>
                  <p className="font-semibold">تنبيهات الأذان</p>
                  <p className="text-sm text-muted-foreground">تلقي تنبيه عند حلول وقت كل صلاة</p>
                </div>
                <Button variant="outline">
                  <Settings className="h-4 w-4 mr-2" />
                  تفعيل
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { name: "الفجر", enabled: true },
                  { name: "الظهر", enabled: true },
                  { name: "العصر", enabled: true },
                  { name: "المغرب", enabled: true },
                  { name: "العشاء", enabled: true },
                ].map((prayer) => (
                  <div key={prayer.name} className="flex items-center justify-between p-3 border rounded-lg">
                    <span className="font-medium">{prayer.name}</span>
                    <div className={`w-4 h-4 rounded-full ${prayer.enabled ? "bg-primary" : "bg-muted"}`} />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Adhan Styles */}
          <Card>
            <CardHeader>
              <CardTitle>أنواع الأذان</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { name: "الأذان المكي", description: "الأذان التقليدي من الحرم المكي" },
                  { name: "الأذان المدني", description: "الأذان من المسجد النبوي" },
                  { name: "الأذان المغربي", description: "الأذان بالطريقة المغربية التقليدية" },
                  { name: "الأذان الأندلسي", description: "الأذان بالنغمة الأندلسية" },
                ].map((style) => (
                  <div
                    key={style.name}
                    className="p-4 border rounded-lg hover:bg-muted/30 cursor-pointer transition-colors"
                  >
                    <h3 className="font-semibold mb-1">{style.name}</h3>
                    <p className="text-sm text-muted-foreground">{style.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}
