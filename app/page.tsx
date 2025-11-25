'use client';

import { useEffect, useRef } from 'react';
import { ArrowRight, Shield, Users, BookOpen, Trophy, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';

export default function HomePage() {
  const heroRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLElement>(null);
  const activitiesRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Scroll reveal animation
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in-up');
        }
      });
    }, observerOptions);

    // Observe elements
    const elementsToObserve = document.querySelectorAll('.reveal-on-scroll');
    elementsToObserve.forEach((el) => observer.observe(el));

    // Parallax effect for hero
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      const parallax = heroRef.current?.querySelector('.parallax-bg') as HTMLElement;
      if (parallax) {
        parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="parallax-bg absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900/20 to-slate-900"></div>
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=1080&width=1920')] bg-cover bg-center opacity-10"></div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="animate-fade-in-down">
            <h1 className="text-5xl md:text-7xl font-bold text- mb-6 typing-animation">
              <span className="text-black-400">RAVEN</span> COMMUNITY
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 animate-fade-in-up animation-delay-300">Komunitas Cybersecurity Indonesia yang Berdedikasi untuk Keamanan Digital</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-600">
              <Button size="lg" className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-full transition-all duration-300 hover:scale-105">
                <Link href="/langganan" className="flex items-center gap-2">
                  Gabung Sekarang <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white px-8 py-3 rounded-full transition-all duration-300 bg-transparent">
                <Link href="/informasi">Pelajari Lebih Lanjut</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <button onClick={() => scrollToSection('stats')} className="text-white/70 hover:text-white transition-colors">
            <ChevronDown className="w-8 h-8" />
          </button>
        </div>
      </section>

      {/* Statistics Section */}
      <section id="stats" ref={statsRef} className="py-20 bg-slate-800/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 reveal-on-scroll">
            <Card className="bg-slate-800 border-slate-700 text-center hover:scale-105 transition-transform duration-300">
              <CardContent className="p-8">
                <Users className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                <h3 className="text-3xl font-bold text-white mb-2 counter" data-target="500">
                  0
                </h3>
                <p className="text-gray-400">Member Aktif</p>
              </CardContent>
            </Card>
            <Card className="bg-slate-800 border-slate-700 text-center hover:scale-105 transition-transform duration-300">
              <CardContent className="p-8">
                <BookOpen className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                <h3 className="text-3xl font-bold text-white mb-2 counter" data-target="150">
                  0
                </h3>
                <p className="text-gray-400">Write-up Published</p>
              </CardContent>
            </Card>
            <Card className="bg-slate-800 border-slate-700 text-center hover:scale-105 transition-transform duration-300">
              <CardContent className="p-8">
                <Trophy className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                <h3 className="text-3xl font-bold text-white mb-2 counter" data-target="75">
                  0
                </h3>
                <p className="text-gray-400">CTF Competitions</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Activities Section */}
      <section id="activities" ref={activitiesRef} className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-white mb-16 reveal-on-scroll">
            Aktivitas <span className="text-blue-400">Komunitas</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Workshop Cybersecurity',
                description: 'Pelatihan intensif tentang keamanan siber untuk pemula hingga advanced',
                icon: Shield,
                color: 'from-blue-500 to-cyan-500',
              },
              {
                title: 'CTF Training',
                description: 'Latihan Capture The Flag untuk mengasah skill hacking ethical',
                icon: Trophy,
                color: 'from-purple-500 to-pink-500',
              },
              {
                title: 'Bug Bounty Mentoring',
                description: 'Bimbingan dari expert untuk memulai karir bug bounty hunter',
                icon: Users,
                color: 'from-green-500 to-emerald-500',
              },
            ].map((activity, index) => (
              <Card key={index} className="bg-slate-800 border-slate-700 overflow-hidden group hover:scale-105 transition-all duration-300 reveal-on-scroll card-flip" style={{ animationDelay: `${index * 200}ms` }}>
                <CardContent className="p-0">
                  <div className={`h-32 bg-gradient-to-r ${activity.color} flex items-center justify-center`}>
                    <activity.icon className="w-16 h-16 text-white" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-3">{activity.title}</h3>
                    <p className="text-gray-400">{activity.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
