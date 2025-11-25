"use client"

import { useEffect, useRef } from "react"
import { Shield, Target, Eye, Users, Award, BookOpen } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export default function InformasiPage() {
  const timelineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Typing animation for vision and mission
    const typeWriter = (element: HTMLElement, text: string, speed = 50) => {
      let i = 0
      element.innerHTML = ""
      const timer = setInterval(() => {
        if (i < text.length) {
          element.innerHTML += text.charAt(i)
          i++
        } else {
          clearInterval(timer)
        }
      }, speed)
    }

    // Intersection Observer for animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target.classList.contains("typing-target")) {
              const text = entry.target.getAttribute("data-text") || ""
              typeWriter(entry.target as HTMLElement, text)
            }
            entry.target.classList.add("animate-fade-in-up")
          }
        })
      },
      { threshold: 0.3 },
    )

    const elementsToObserve = document.querySelectorAll(".reveal-on-scroll, .typing-target")
    elementsToObserve.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const timeline = [
    {
      year: "2020",
      title: "Founding",
      description: "RAVEN Community didirikan oleh sekelompok cybersecurity enthusiast",
    },
    {
      year: "2021",
      title: "First Workshop",
      description: "Workshop pertama dengan 50+ peserta tentang Web Application Security",
    },
    {
      year: "2022",
      title: "CTF Team",
      description: "Membentuk tim CTF dan meraih juara 3 di kompetisi nasional",
    },
    {
      year: "2023",
      title: "Bug Bounty Program",
      description: "Meluncurkan program mentoring bug bounty hunting",
    },
    {
      year: "2024",
      title: "500+ Members",
      description: "Mencapai milestone 500+ member aktif di komunitas",
    },
  ]

  const activities = [
    {
      icon: BookOpen,
      title: "Workshop & Training",
      description: "Pelatihan rutin tentang berbagai aspek cybersecurity dari basic hingga advanced level",
      features: ["Web Application Security", "Network Penetration Testing", "Digital Forensics", "Malware Analysis"],
    },
    {
      icon: Award,
      title: "CTF Competitions",
      description: "Kompetisi Capture The Flag untuk mengasah skill praktis dalam cybersecurity",
      features: ["Weekly CTF Challenges", "Team Competitions", "Individual Rankings", "Prize Rewards"],
    },
    {
      icon: Users,
      title: "Mentoring Program",
      description: "Program bimbingan one-on-one dengan expert untuk pengembangan karir",
      features: ["Bug Bounty Mentoring", "Career Guidance", "Technical Review", "Portfolio Building"],
    },
  ]

  return (
    <div className="min-h-screen bg-slate-900 py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Tentang <span className="text-blue-400">RAVEN</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Komunitas cybersecurity Indonesia yang berkomitmen untuk meningkatkan kesadaran dan kemampuan keamanan
            digital di Indonesia
          </p>
        </div>

        {/* Vision & Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <Card className="bg-slate-800 border-slate-700 reveal-on-scroll">
            <CardContent className="p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center">
                  <Eye className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-white">Visi</h2>
              </div>
              <p
                className="text-lg text-gray-300 leading-relaxed typing-target"
                data-text="Menjadi komunitas cybersecurity terdepan di Indonesia yang mampu melahirkan talenta-talenta unggul dalam bidang keamanan siber dan berkontribusi dalam membangun ekosistem digital yang aman."
              ></p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700 reveal-on-scroll">
            <CardContent className="p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-white">Misi</h2>
              </div>
              <ul className="text-lg text-gray-300 space-y-3">
                <li className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                  Menyelenggarakan pelatihan dan workshop cybersecurity berkualitas
                </li>
                <li className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                  Memfasilitasi sharing knowledge antar praktisi cybersecurity
                </li>
                <li className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                  Mengembangkan ekosistem cybersecurity Indonesia
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Timeline */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold text-center text-white mb-12">
            Perjalanan <span className="text-blue-400">Kami</span>
          </h2>

          <div ref={timelineRef} className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-blue-400"></div>

            {timeline.map((item, index) => (
              <div
                key={index}
                className={`flex items-center mb-12 reveal-on-scroll ${
                  index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                }`}
              >
                <div className={`w-1/2 ${index % 2 === 0 ? "pr-8 text-right" : "pl-8"}`}>
                  <Card className="bg-slate-800 border-slate-700 hover:scale-105 transition-transform duration-300">
                    <CardContent className="p-6">
                      <div className="text-2xl font-bold text-blue-400 mb-2">{item.year}</div>
                      <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                      <p className="text-gray-400">{item.description}</p>
                    </CardContent>
                  </Card>
                </div>

                <div className="w-8 h-8 bg-blue-500 rounded-full border-4 border-slate-900 z-10 flex-shrink-0"></div>

                <div className="w-1/2"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Activities */}
        <div>
          <h2 className="text-4xl font-bold text-center text-white mb-12">
            Kegiatan <span className="text-blue-400">Kami</span>
          </h2>

          <div className="space-y-8">
            {activities.map((activity, index) => (
              <Card
                key={index}
                className="bg-slate-800 border-slate-700 reveal-on-scroll hover:scale-105 transition-all duration-300"
              >
                <CardContent className="p-8">
                  <div className="flex flex-col lg:flex-row gap-8">
                    <div className="flex-shrink-0">
                      <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                        <activity.icon className="w-10 h-10 text-white" />
                      </div>
                    </div>

                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-white mb-4">{activity.title}</h3>
                      <p className="text-gray-400 mb-6 text-lg">{activity.description}</p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {activity.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-center gap-3">
                            <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                            <span className="text-gray-300">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
