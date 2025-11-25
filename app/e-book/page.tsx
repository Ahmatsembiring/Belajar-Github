"use client"

import { useState } from "react"
import { Search, Download, Eye, Filter, BookOpen, Star, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

const categories = ["Semua", "Pemula", "Bug Bounty", "OSINT", "Malware Analysis", "Network Security", "Web Security"]

const ebooks = [
  {
    id: 1,
    title: "Panduan Lengkap Bug Bounty untuk Pemula",
    author: "RAVEN Team",
    category: "Bug Bounty",
    level: "Pemula",
    pages: 120,
    rating: 4.8,
    downloads: 1250,
    date: "2024-01-15",
    description:
      "Panduan komprehensif untuk memulai karir sebagai bug bounty hunter, mulai dari dasar-dasar hingga teknik advanced.",
    cover: "/placeholder.svg?height=300&width=200",
    preview:
      "Bab 1: Pengenalan Bug Bounty\n\nBug bounty adalah program yang dijalankan oleh perusahaan untuk mengundang security researcher...",
  },
  {
    id: 2,
    title: "OSINT Techniques & Tools",
    author: "Security Expert",
    category: "OSINT",
    level: "Menengah",
    pages: 95,
    rating: 4.6,
    downloads: 890,
    date: "2024-02-20",
    description:
      "Teknik dan tools OSINT (Open Source Intelligence) untuk investigasi digital dan information gathering.",
    cover: "/placeholder.svg?height=300&width=200",
    preview: "Bab 1: Pengenalan OSINT\n\nOSINT (Open Source Intelligence) adalah metodologi pengumpulan informasi...",
  },
  {
    id: 3,
    title: "Web Application Security Testing",
    author: "Penetration Tester",
    category: "Web Security",
    level: "Advanced",
    pages: 180,
    rating: 4.9,
    downloads: 2100,
    date: "2024-03-10",
    description: "Panduan lengkap testing keamanan aplikasi web, termasuk OWASP Top 10 dan teknik exploitation.",
    cover: "/placeholder.svg?height=300&width=200",
    preview: "Bab 1: Metodologi Testing\n\nWeb application security testing memerlukan pendekatan yang sistematis...",
  },
  {
    id: 4,
    title: "Malware Analysis Fundamentals",
    author: "Malware Analyst",
    category: "Malware Analysis",
    level: "Menengah",
    pages: 150,
    rating: 4.7,
    downloads: 670,
    date: "2024-04-05",
    description: "Dasar-dasar analisis malware, reverse engineering, dan teknik deteksi malware.",
    cover: "/placeholder.svg?height=300&width=200",
    preview:
      "Bab 1: Pengenalan Malware\n\nMalware adalah software yang dirancang untuk merusak atau mengakses sistem...",
  },
  {
    id: 5,
    title: "Network Penetration Testing",
    author: "Network Security Expert",
    category: "Network Security",
    level: "Advanced",
    pages: 200,
    rating: 4.8,
    downloads: 1450,
    date: "2024-05-12",
    description: "Panduan komprehensif untuk melakukan penetration testing pada infrastruktur jaringan.",
    cover: "/placeholder.svg?height=300&width=200",
    preview: "Bab 1: Metodologi Pentest\n\nNetwork penetration testing adalah proses evaluasi keamanan jaringan...",
  },
  {
    id: 6,
    title: "Cybersecurity untuk Pemula",
    author: "RAVEN Community",
    category: "Pemula",
    level: "Pemula",
    pages: 80,
    rating: 4.5,
    downloads: 3200,
    date: "2024-06-01",
    description: "Pengenalan dasar cybersecurity untuk pemula yang ingin memulai karir di bidang keamanan siber.",
    cover: "/placeholder.svg?height=300&width=200",
    preview:
      "Bab 1: Apa itu Cybersecurity?\n\nCybersecurity adalah praktik melindungi sistem, jaringan, dan program...",
  },
]

export default function EBookPage() {
  const [selectedCategory, setSelectedCategory] = useState("Semua")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedBook, setSelectedBook] = useState<(typeof ebooks)[0] | null>(null)

  const filteredBooks = ebooks.filter((book) => {
    const matchesCategory = selectedCategory === "Semua" || book.category === selectedCategory
    const matchesSearch =
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const handleDownload = (book: (typeof ebooks)[0]) => {
    // Simulate download
    const link = document.createElement("a")
    link.href = "#"
    link.download = `${book.title}.pdf`
    link.click()
  }

  return (
    <div className="min-h-screen bg-slate-900 py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            E-Book <span className="text-blue-400">Library</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Koleksi e-book cybersecurity gratis untuk meningkatkan pengetahuan dan skill Anda
          </p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col lg:flex-row gap-6 mb-12">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="Cari e-book..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-slate-800 border-slate-700 text-white placeholder:text-gray-400"
            />
          </div>

          <div className="flex gap-2 flex-wrap">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className={`${
                  selectedCategory === category
                    ? "bg-blue-500 hover:bg-blue-600 text-white"
                    : "border-slate-600 text-gray-400 hover:text-white hover:border-blue-400"
                }`}
              >
                <Filter className="w-4 h-4 mr-2" />
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* E-books Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBooks.map((book) => (
            <Card
              key={book.id}
              className="bg-slate-800 border-slate-700 hover:scale-105 transition-all duration-300 group"
            >
              <CardHeader className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={book.cover || "/placeholder.svg"}
                    alt={book.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="bg-blue-500 text-white">
                      {book.level}
                    </Badge>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-white mb-2 line-clamp-2">{book.title}</h3>
                  <p className="text-gray-400 text-sm mb-2">oleh {book.author}</p>
                  <p className="text-gray-500 text-sm line-clamp-3">{book.description}</p>
                </div>

                <div className="flex items-center gap-4 mb-4 text-sm text-gray-400">
                  <div className="flex items-center gap-1">
                    <BookOpen className="w-4 h-4" />
                    {book.pages} hal
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400" />
                    {book.rating}
                  </div>
                  <div className="flex items-center gap-1">
                    <Download className="w-4 h-4" />
                    {book.downloads}
                  </div>
                </div>

                <div className="flex items-center gap-2 mb-4">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-400">{new Date(book.date).toLocaleDateString("id-ID")}</span>
                </div>

                <div className="flex gap-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 border-slate-600 text-gray-400 hover:text-white hover:border-blue-400 bg-transparent"
                        onClick={() => setSelectedBook(book)}
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        Preview
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-slate-800 border-slate-700 max-w-2xl">
                      <DialogHeader>
                        <DialogTitle className="text-white">{book.title}</DialogTitle>
                      </DialogHeader>
                      <div className="text-gray-300 whitespace-pre-line">{book.preview}</div>
                    </DialogContent>
                  </Dialog>

                  <Button
                    size="sm"
                    className="flex-1 bg-blue-500 hover:bg-blue-600 text-white"
                    onClick={() => handleDownload(book)}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredBooks.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Tidak ada e-book ditemukan</h3>
            <p className="text-gray-400">Coba ubah kata kunci pencarian atau filter kategori</p>
          </div>
        )}
      </div>
    </div>
  )
}
