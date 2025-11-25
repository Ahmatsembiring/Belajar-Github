"use client"

import { useState, useEffect } from "react"
import { User, Mail, Linkedin, Github, ChevronDown, ChevronUp } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

// Impor gambar secara manual jika ada di folder src/assets (opsional)
import ahmat from '../public/img/homeme/ahmat.png';
import avatarJames from '../assets/img/toppost/gambar1.png';

const organizationData = {
  founder: {
    name: 'Ahmat Paryoga Sembiring',
    role: 'Founder & Lead Security Researcher',
    bio: '10+ tahun pengalaman di bidang cybersecurity, certified ethical hacker, dan bug bounty hunter profesional.',
    image:ahmat,
    // avatar: ahmatAvatar,
    email: 'ahmatprayoga099@gmail.com',
    linkedin: 'www.linkedin.com/in/ahmat-prayoga-sembiring-883a87302',
    github: 'https://github.com/Ahmatsembiring',
    specialization: ['Penetration Testing', 'Bug Bounty', 'Security Research'],
  },

  coreTeam: [
    {
      name: 'Sarah Putri',
      role: 'Head of Education',
      bio: 'Spesialis dalam pengembangan kurikulum cybersecurity dan pelatihan. Berpengalaman sebagai security consultant di berbagai perusahaan multinasional.',
      avatar: '/placeholder.svg?height=150&width=150',
      email: 'sarah@raven-community.id',
      linkedin: '#',
      github: '#',
      specialization: ['Security Training', 'Curriculum Development', 'OWASP'],
    },
    {
      name: 'Budi Santoso',
      role: 'CTF Team Leader',
      bio: 'Champion di berbagai kompetisi CTF internasional. Ahli dalam reverse engineering dan binary exploitation.',
      avatar: '/placeholder.svg?height=150&width=150',
      email: 'budi@raven-community.id',
      linkedin: '#',
      github: '#',
      specialization: ['CTF', 'Reverse Engineering', 'Binary Exploitation'],
    },
    {
      name: 'Maya Sari',
      role: 'Community Manager',
      bio: 'Mengelola komunitas dan event. Background di digital marketing dan community building untuk tech communities.',
      avatar: '/placeholder.svg?height=150&width=150',
      email: 'maya@raven-community.id',
      linkedin: '#',
      github: '#',
      specialization: ['Community Management', 'Event Planning', 'Digital Marketing'],
    },
  ],

  mentors: [
    {
      name: 'Dr. Andi Wijaya',
      role: 'Senior Security Consultant',
      bio: 'PhD in Computer Security, 15+ tahun pengalaman di industri cybersecurity, penulis beberapa paper security research.',
      avatar: '/placeholder.svg?height=150&width=150',
      specialization: ['Malware Analysis', 'Digital Forensics', 'Research'],
    },
    {
      name: 'Lisa Chen',
      role: 'Bug Bounty Expert',
      bio: 'Top bug bounty hunter dengan earnings $500K+. Spesialis dalam web application security dan mobile security.',
      avatar: '/placeholder.svg?height=150&width=150',
      specialization: ['Web Security', 'Mobile Security', 'Bug Bounty'],
    },
    {
      name: 'Reza Pratama',
      role: 'Network Security Specialist',
      bio: 'CISSP certified, ahli dalam network security dan infrastructure protection. Bekerja di perusahaan fintech terkemuka.',
      avatar: '/placeholder.svg?height=150&width=150',
      specialization: ['Network Security', 'Infrastructure', 'Compliance'],
    },
  ],

  volunteers: [
    {
      name: 'Dika Ramadhan',
      role: 'Content Creator',
      specialization: ['Technical Writing', 'Video Production'],
    },
    {
      name: 'Fitri Handayani',
      role: 'Social Media Manager',
      specialization: ['Social Media', 'Content Strategy'],
    },
    {
      name: 'Arif Setiawan',
      role: 'Workshop Assistant',
      specialization: ['Training Support', 'Technical Support'],
    },
    {
      name: 'Nanda Pratiwi',
      role: 'Event Coordinator',
      specialization: ['Event Management', 'Logistics'],
    },
  ],
};

export default function StrukturOrganisasiPage() {
  const [selectedMember, setSelectedMember] = useState<any>(null)
  const [expandedSection, setExpandedSection] = useState<string>("founder")
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    // Animation on mount
    const timer = setTimeout(() => setIsAnimating(true), 100)
    return () => clearTimeout(timer)
  }, [])

  const handleMemberClick = (member: any) => {
    setSelectedMember(member)
  }

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? "" : section)
  }

  const MemberCard = ({ member, isFounder = false, showDetails = true }: any) => (
    <Card
      className={`bg-slate-800 border-slate-700 hover:scale-105 transition-all duration-300 cursor-pointer group ${
        isFounder ? "ring-2 ring-blue-400" : ""
      }`}
      onClick={() => showDetails && handleMemberClick(member)}
    >
      <CardContent className="p-6 text-center">
        <div className="relative mb-4">
          <img
            src={member.avatar || "/placeholder.svg"}
            alt={member.name}
            className="w-24 h-24 rounded-full mx-auto border-4 border-slate-600 group-hover:border-blue-400 transition-colors"
          />
          {isFounder && (
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">★</span>
            </div>
          )}
        </div>

        <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
        <p className="text-blue-400 font-medium mb-3">{member.role}</p>

        {member.bio && <p className="text-gray-400 text-sm mb-4 line-clamp-3">{member.bio}</p>}

        <div className="flex flex-wrap gap-1 justify-center mb-4">
          {member.specialization?.map((spec: string, index: number) => (
            <span key={index} className="px-2 py-1 bg-slate-700 text-xs text-gray-300 rounded-full">
              {spec}
            </span>
          ))}
        </div>

        {showDetails && (member.email || member.linkedin || member.github) && (
          <div className="flex justify-center gap-3">
            {member.email && (
              <a href={`mailto:${member.email}`} className="text-gray-400 hover:text-blue-400 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            )}
            {member.linkedin && (
              <a href={member.linkedin} className="text-gray-400 hover:text-blue-400 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            )}
            {member.github && (
              <a href={member.github} className="text-gray-400 hover:text-blue-400 transition-colors">
                <Github className="w-5 h-5" />
              </a>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )

  return (
    <div className="min-h-screen bg-slate-900 py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Struktur <span className="text-blue-400">Organisasi</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Tim yang berdedikasi untuk membangun komunitas cybersecurity terbaik di Indonesia
          </p>
        </div>

        {/* Founder Section */}
        <div className="mb-16">
          <div className="flex items-center justify-center mb-8">
            <Button
              variant="ghost"
              onClick={() => toggleSection("founder")}
              className="text-2xl font-bold text-white hover:text-blue-400 flex items-center gap-2"
            >
              Founder
              {expandedSection === "founder" ? <ChevronUp /> : <ChevronDown />}
            </Button>
          </div>

          {expandedSection === "founder" && (
            <div className="flex justify-center">
              <div className="max-w-md">
                <MemberCard member={organizationData.founder} isFounder={true} />
              </div>
            </div>
          )}
        </div>

        {/* Core Team Section */}
        <div className="mb-16">
          <div className="flex items-center justify-center mb-8">
            <Button
              variant="ghost"
              onClick={() => toggleSection("coreTeam")}
              className="text-2xl font-bold text-white hover:text-blue-400 flex items-center gap-2"
            >
              Core Team
              {expandedSection === "coreTeam" ? <ChevronUp /> : <ChevronDown />}
            </Button>
          </div>

          {expandedSection === "coreTeam" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {organizationData.coreTeam.map((member, index) => (
                <MemberCard key={index} member={member} />
              ))}
            </div>
          )}
        </div>

        {/* Mentors Section */}
        <div className="mb-16">
          <div className="flex items-center justify-center mb-8">
            <Button
              variant="ghost"
              onClick={() => toggleSection("mentors")}
              className="text-2xl font-bold text-white hover:text-blue-400 flex items-center gap-2"
            >
              Mentors
              {expandedSection === "mentors" ? <ChevronUp /> : <ChevronDown />}
            </Button>
          </div>

          {expandedSection === "mentors" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {organizationData.mentors.map((member, index) => (
                <MemberCard key={index} member={member} showDetails={false} />
              ))}
            </div>
          )}
        </div>

        {/* Volunteers Section */}
        <div className="mb-16">
          <div className="flex items-center justify-center mb-8">
            <Button
              variant="ghost"
              onClick={() => toggleSection("volunteers")}
              className="text-2xl font-bold text-white hover:text-blue-400 flex items-center gap-2"
            >
              Volunteers
              {expandedSection === "volunteers" ? <ChevronUp /> : <ChevronDown />}
            </Button>
          </div>

          {expandedSection === "volunteers" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {organizationData.volunteers.map((member, index) => (
                <Card key={index} className="bg-slate-800 border-slate-700 hover:scale-105 transition-all duration-300">
                  <CardContent className="p-4 text-center">
                    <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-3">
                      <User className="w-8 h-8 text-gray-400" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-1">{member.name}</h3>
                    <p className="text-blue-400 text-sm font-medium mb-2">{member.role}</p>
                    <div className="flex flex-wrap gap-1 justify-center">
                      {member.specialization.map((spec, specIndex) => (
                        <span key={specIndex} className="px-2 py-1 bg-slate-700 text-xs text-gray-300 rounded-full">
                          {spec}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Organization Chart SVG */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center text-white mb-12">
            Bagan <span className="text-blue-400">Organisasi</span>
          </h2>

          <div className="bg-slate-800 rounded-lg p-8 overflow-x-auto">
            <svg viewBox="0 0 800 600" className="w-full h-auto min-w-[600px]">
              {/* Founder */}
              <rect x="350" y="50" width="100" height="60" rx="10" fill="#3b82f6" />
              <text x="400" y="75" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">
                Founder
              </text>
              <text x="400" y="90" textAnchor="middle" fill="white" fontSize="10">
                Ahmad Rizki
              </text>

              {/* Lines from Founder */}
              <line x1="400" y1="110" x2="400" y2="150" stroke="#64748b" strokeWidth="2" />
              <line x1="200" y1="150" x2="600" y2="150" stroke="#64748b" strokeWidth="2" />

              {/* Core Team */}
              <line x1="150" y1="150" x2="150" y2="180" stroke="#64748b" strokeWidth="2" />
              <rect x="100" y="180" width="100" height="60" rx="10" fill="#10b981" />
              <text x="150" y="200" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">
                Head of Education
              </text>
              <text x="150" y="215" textAnchor="middle" fill="white" fontSize="9">
                Sarah Putri
              </text>

              <line x1="400" y1="150" x2="400" y2="180" stroke="#64748b" strokeWidth="2" />
              <rect x="350" y="180" width="100" height="60" rx="10" fill="#10b981" />
              <text x="400" y="200" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">
                CTF Team Leader
              </text>
              <text x="400" y="215" textAnchor="middle" fill="white" fontSize="9">
                Budi Santoso
              </text>

              <line x1="650" y1="150" x2="650" y2="180" stroke="#64748b" strokeWidth="2" />
              <rect x="600" y="180" width="100" height="60" rx="10" fill="#10b981" />
              <text x="650" y="200" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">
                Community Manager
              </text>
              <text x="650" y="215" textAnchor="middle" fill="white" fontSize="9">
                Maya Sari
              </text>

              {/* Mentors */}
              <line x1="400" y1="240" x2="400" y2="280" stroke="#64748b" strokeWidth="2" />
              <line x1="200" y1="280" x2="600" y2="280" stroke="#64748b" strokeWidth="2" />

              <line x1="250" y1="280" x2="250" y2="310" stroke="#64748b" strokeWidth="2" />
              <rect x="200" y="310" width="100" height="50" rx="10" fill="#8b5cf6" />
              <text x="250" y="330" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">
                Mentors
              </text>
              <text x="250" y="345" textAnchor="middle" fill="white" fontSize="9">
                3 Experts
              </text>

              <line x1="550" y1="280" x2="550" y2="310" stroke="#64748b" strokeWidth="2" />
              <rect x="500" y="310" width="100" height="50" rx="10" fill="#f59e0b" />
              <text x="550" y="330" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">
                Volunteers
              </text>
              <text x="550" y="345" textAnchor="middle" fill="white" fontSize="9">
                4 Members
              </text>
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}
