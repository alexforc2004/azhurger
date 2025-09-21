"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Navigation, MapPin, Compass } from "lucide-react"
import Link from "next/link"

export default function QiblaPage() {
  const [heading, setHeading] = useState<number | null>(null)
  const [qiblaDirection, setQiblaDirection] = useState<number>(45) // Approximate for Morocco
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [permissionStatus, setPermissionStatus] = useState<"granted" | "denied" | "prompt">("prompt")

  useEffect(() => {
    // Check if geolocation is available
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords
          setLocation({ lat: latitude, lng: longitude })

          // Calculate Qibla direction (simplified calculation)
          // In production, use proper Qibla calculation library
          const qibla = calculateQiblaDirection(latitude, longitude)
          setQiblaDirection(qibla)
        },
        (error) => {
          console.error("Geolocation error:", error)
          setPermissionStatus("denied")
        },
      )
    }

    // Check if device orientation is available
    if ("DeviceOrientationEvent" in window) {
      const handleOrientation = (event: DeviceOrientationEvent) => {
        if (event.alpha !== null) {
          setHeading(360 - event.alpha) // Convert to compass heading
        }
      }

      window.addEventListener("deviceorientation", handleOrientation)
      return () => window.removeEventListener("deviceorientation", handleOrientation)
    }
  }, [])

  const calculateQiblaDirection = (lat: number, lng: number): number => {
    // Simplified Qibla calculation for Morocco
    // Kaaba coordinates: 21.4225, 39.8262
    const kaabaLat = 21.4225
    const kaabaLng = 39.8262

    const dLng = ((kaabaLng - lng) * Math.PI) / 180
    const lat1 = (lat * Math.PI) / 180
    const lat2 = (kaabaLat * Math.PI) / 180

    const y = Math.sin(dLng) * Math.cos(lat2)
    const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng)

    let bearing = (Math.atan2(y, x) * 180) / Math.PI
    bearing = (bearing + 360) % 360

    return Math.round(bearing)
  }

  const requestPermissions = async () => {
    try {
      // Request device orientation permission (iOS 13+)
      if (typeof (DeviceOrientationEvent as any).requestPermission === "function") {
        const permission = await (DeviceOrientationEvent as any).requestPermission()
        setPermissionStatus(permission)
      }
    } catch (error) {
      console.error("Permission request failed:", error)
    }
  }

  const getQiblaIndicator = () => {
    if (heading === null) return 0
    return qiblaDirection - heading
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
            <h1 className="text-2xl font-bold">اتجاه القبلة</h1>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto space-y-8">
          {/* Compass Card */}
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2">
                <Compass className="h-6 w-6" />
                بوصلة القبلة
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Compass Display */}
              <div className="relative w-64 h-64 mx-auto">
                {/* Compass Circle */}
                <div className="absolute inset-0 border-4 border-primary/20 rounded-full">
                  {/* Compass Markings */}
                  <div className="absolute inset-2 border border-muted rounded-full">
                    {/* North Marker */}
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                      <div className="w-2 h-6 bg-red-500 rounded-full"></div>
                      <span className="absolute top-6 left-1/2 transform -translate-x-1/2 text-xs font-bold">N</span>
                    </div>

                    {/* Qibla Direction Indicator */}
                    <div
                      className="absolute top-1/2 left-1/2 w-1 h-24 bg-primary origin-bottom transform -translate-x-1/2 -translate-y-full transition-transform duration-300"
                      style={{
                        transform: `translate(-50%, -100%) rotate(${getQiblaIndicator()}deg)`,
                      }}
                    >
                      <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                        <Navigation className="h-4 w-4 text-primary" />
                      </div>
                    </div>

                    {/* Center Dot */}
                    <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-primary rounded-full transform -translate-x-1/2 -translate-y-1/2"></div>
                  </div>
                </div>
              </div>

              {/* Direction Info */}
              <div className="text-center space-y-2">
                <Badge variant="outline" className="text-lg px-4 py-2">
                  {qiblaDirection}° شمال شرق
                </Badge>
                {heading !== null && (
                  <p className="text-sm text-muted-foreground">اتجاه الجهاز: {Math.round(heading)}°</p>
                )}
              </div>

              {/* Instructions */}
              <div className="text-center space-y-2">
                <p className="text-sm text-muted-foreground">امسك الجهاز بشكل مسطح واتجه نحو السهم الأخضر</p>
                {permissionStatus === "prompt" && (
                  <Button onClick={requestPermissions} variant="outline">
                    تفعيل البوصلة
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Location Info */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                معلومات الموقع
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {location ? (
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-muted/30 rounded-lg">
                    <p className="text-sm text-muted-foreground">خط العرض</p>
                    <p className="font-semibold">{location.lat.toFixed(4)}°</p>
                  </div>
                  <div className="text-center p-3 bg-muted/30 rounded-lg">
                    <p className="text-sm text-muted-foreground">خط الطول</p>
                    <p className="font-semibold">{location.lng.toFixed(4)}°</p>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-muted-foreground mb-4">يتم تحديد موقعك...</p>
                  <p className="text-sm text-muted-foreground">
                    يرجى السماح للتطبيق بالوصول إلى موقعك لحساب اتجاه القبلة بدقة
                  </p>
                </div>
              )}

              {/* Distance to Kaaba */}
              <div className="text-center p-4 bg-primary/10 rounded-lg border border-primary/20">
                <p className="text-sm text-muted-foreground mb-1">المسافة إلى الكعبة المشرفة</p>
                <p className="text-lg font-semibold text-primary">
                  {location ? `${Math.round(calculateDistance(location.lat, location.lng))} كم` : "---"}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Prayer Times Reminder */}
          <Card className="bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
            <CardContent className="p-6 text-center">
              <p className="text-sm text-muted-foreground mb-2">تذكير</p>
              <p className="font-semibold text-primary mb-2">"فَوَلِّ وَجْهَكَ شَطْرَ الْمَسْجِدِ الْحَرَامِ"</p>
              <p className="text-xs text-muted-foreground">
                "So turn your face toward al-Masjid al-Haram" - البقرة 144
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}

function calculateDistance(lat: number, lng: number): number {
  // Calculate distance to Kaaba using Haversine formula
  const kaabaLat = 21.4225
  const kaabaLng = 39.8262

  const R = 6371 // Earth's radius in km
  const dLat = ((kaabaLat - lat) * Math.PI) / 180
  const dLng = ((kaabaLng - lng) * Math.PI) / 180

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat * Math.PI) / 180) * Math.cos((kaabaLat * Math.PI) / 180) * Math.sin(dLng / 2) * Math.sin(dLng / 2)

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}
