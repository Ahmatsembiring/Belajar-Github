"use client"

import type React from "react"

import { useState } from "react"
import { Mail, Check, Users, BookOpen, Award, MessageCircle, Bell, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"

export default function LanggananPage() {
  const [email, setEmail] = useState("")
  const [isSubscribing, setIsSubscribing] = useState(false)
  const [isSubscribed, setIsSubscribed] = useState(false)
  const { toast } = useToast()

  const benefits = [
    {
      icon: Bell,
      title: "Notifikasi Event",
      description: "Dapatkan pemberitahuan pertama tentang workshop, webinar, dan kompetisi CTF",
    },
    {
      icon: BookOpen,
      title: "E-book Eksklusif",
      description: "Akses ke e-book premium dan materi pembelajaran yang tidak tersedia untuk umum",
    },
    {
      icon: MessageCircle,
      title: "Discord VIP",
      description: "Akses ke channel Discord eksklusif untuk diskusi dengan expert dan member premium",
    },
    {
      icon: Award,
      title: "Sertifikat",
      description: "Sertifikat digital untuk setiap workshop dan training yang Anda ikuti",
    },
    {
      icon: Users,
      title: "Mentoring Priority",
      description: "Prioritas dalam program mentoring one-on-one dengan cybersecurity expert",
    },
  ]

  const validateEmail = (email: string) => {
    return /\S+@\S+\.\S+/.test(email)
  }

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!email.trim()) {
      toast({
        title: "Error",
        description: "Email harus diisi",
        variant: "destructive",
      })
      return
    }

    if (!validateEmail(email)) {
      toast({
        title: "Error",
        description: "Format email tidak valid",
        variant: "destructive",
      })
      return
    }

    setIsSubscribing(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsSubscribed(true)
    setIsSubscribing(false)

    toast({
      title: "Berhasil Berlangganan!",
      description: "Selamat datang di RAVEN Community! Check email Anda untuk konfirmasi.",
    })
  }

  if (isSubscribed) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
              <Check className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Selamat Datang di <span className="text-blue-400">RAVEN!</span>
            </h1>
            <p className="text-xl text-gray-400 mb-8">
              Terima kasih telah bergabung dengan komunitas cybersecurity terbaik di Indonesia. Kami telah mengirimkan
              email konfirmasi ke <span className="text-blue-400">{email}</span>
            </p>
            <div className="space-y-4">
              <p className="text-gray-300">Langkah selanjutnya:</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
                <Card className="bg-slate-800 border-slate-700">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                        1
                      </div>
                      <h3 className="font-semibold text-white">Check Email</h3>
                    </div>
                    <p className="text-sm text-gray-400">Konfirmasi email Anda</p>
                  </CardContent>
                </Card>
                <Card className="bg-slate-800 border-slate-700">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                        2
                      </div>
                      <h3 className="font-semibold text-white">Join Discord</h3>
                    </div>
                    <p className="text-sm text-gray-400">Bergabung dengan server Discord</p>
                  </CardContent>
                </Card>
                <Card className="bg-slate-800 border-slate-700">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                        3
                      </div>
                      <h3 className="font-semibold text-white">Start Learning</h3>
                    </div>
                    <p className="text-sm text-gray-400">Mulai belajar cybersecurity</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-900 py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Bergabung dengan <span className="text-blue-400">RAVEN</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Dapatkan akses eksklusif ke konten premium, event, dan komunitas cybersecurity terbaik di Indonesia
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Benefits */}
          <div>
            <h2 className="text-3xl font-bold text-white mb-8">Manfaat Berlangganan</h2>
            <div className="space-y-6">
              {benefits.map((benefit, index) => (
                <Card key={index} className="bg-slate-800 border-slate-700 hover:scale-105 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                        <benefit.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white mb-2">{benefit.title}</h3>
                        <p className="text-gray-400">{benefit.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Subscription Form */}
          <div className="lg:sticky lg:top-24">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-2xl text-white text-center">Mulai Perjalanan Cybersecurity Anda</CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <form onSubmit={handleSubscribe} className="space-y-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="nama@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="pl-10 bg-slate-700 border-slate-600 text-white placeholder:text-gray-400 h-12"
                        required
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubscribing}
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 h-12 rounded-lg transition-all duration-300 hover:scale-105"
                  >
                    {isSubscribing ? (
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Memproses...
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Send className="w-5 h-5" />
                        Bergabung Sekarang - GRATIS
                      </div>
                    )}
                  </Button>

                  <div className="text-center">
                    <p className="text-sm text-gray-400">
                      Dengan mendaftar, Anda menyetujui{" "}
                      <a href="#" className="text-blue-400 hover:underline">
                        Terms of Service
                      </a>{" "}
                      dan{" "}
                      <a href="#" className="text-blue-400 hover:underline">
                        Privacy Policy
                      </a>
                    </p>
                  </div>
                </form>

                {/* Stats */}
                <div className="mt-8 pt-8 border-t border-slate-700">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-blue-400">500+</div>
                      <div className="text-sm text-gray-400">Members</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-green-400">150+</div>
                      <div className="text-sm text-gray-400">Resources</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-purple-400">75+</div>
                      <div className="text-sm text-gray-400">Events</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
