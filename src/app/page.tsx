'use client'

import { useState, useEffect, useRef } from 'react'

// 数字动画组件
function AnimatedNumber({ end, duration = 2000, suffix = '' }: { end: number, duration?: number, suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          let startTime: number
          const animate = (currentTime: number) => {
            if (!startTime) startTime = currentTime
            const progress = Math.min((currentTime - startTime) / duration, 1)
            setCount(Math.floor(progress * end))
            if (progress < 1) {
              requestAnimationFrame(animate)
            }
          }
          requestAnimationFrame(animate)
        }
      },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [end, duration])

  return <div ref={ref}>{count}{suffix}</div>
}

// 滚动动画组件
function FadeInSection({ children, className = '' }: { children: React.ReactNode, className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} ${className}`}
    >
      {children}
    </div>
  )
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <h1 className={`text-2xl font-bold transition-colors ${scrolled ? 'text-blue-900' : 'text-white'}`}>LONG-SCALE</h1>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {['Home', 'About', 'Services', 'Case Studies', 'Partners', 'Contact'].map((item) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase().replace(' ', '-')}`} 
                  className={`font-medium transition-all hover:scale-105 ${scrolled ? 'text-gray-700 hover:text-blue-600' : 'text-white/90 hover:text-white'}`}
                >
                  {item}
                </a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button 
              className={`md:hidden p-2 ${scrolled ? 'text-gray-900' : 'text-white'}`}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          <div className={`md:hidden overflow-hidden transition-all duration-300 ${menuOpen ? 'max-h-96 pb-4' : 'max-h-0'}`}>
            {['Home', 'About', 'Services', 'Case Studies', 'Partners', 'Contact'].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`} 
                className={`block py-3 font-medium ${scrolled ? 'text-gray-700' : 'text-white'}`}
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image - Global Network */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=2000&q=80)'
          }}
        ></div>
        
        {/* Dark Overlay with Geometric Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-blue-900/85 to-slate-900/90"></div>
        
        {/* Geometric Pattern */}
        <div className="absolute inset-0 opacity-15">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(rgba(59, 130, 246, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59, 130, 246, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px'
          }}></div>
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(45deg, transparent 48%, rgba(59, 130, 246, 0.15) 49%, rgba(59, 130, 246, 0.15) 51%, transparent 52%)`,
            backgroundSize: '80px 80px'
          }}></div>
        </div>

        {/* Animated Floating Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-64 h-64 border border-blue-400/20 rounded-full animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-80 h-80 border border-blue-400/20 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <p className="text-2xl md:text-4xl text-blue-200 mb-6 font-bold tracking-wide">
            Empowering Chinese Automotive Excellence
          </p>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight animate-fade-in-up">
            Going Global
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            Your trusted partner for global engineering, project management, and market entry solutions across 6 continents.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#contact" className="group px-8 py-4 bg-white text-blue-900 font-semibold rounded-lg hover:bg-blue-50 transition-all transform hover:scale-105 shadow-xl hover:shadow-2xl">
              Get Started
              <span className="inline-block ml-2 transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a href="#services" className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-900 transition-all transform hover:scale-105">
              Our Services
            </a>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-32 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1.5 h-3 bg-white/70 rounded-full mt-2 animate-scroll"></div>
          </div>
        </div>

        {/* Stats */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent py-12">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { num: 20, suffix: '+', label: 'Years Experience' },
              { num: 500, suffix: '+', label: 'Projects Delivered' },
              { num: 6, suffix: '', label: 'Continents' },
              { num: 50, suffix: '+', label: 'Countries' },
            ].map((stat, i) => (
              <div key={i} className="group cursor-default">
                <div className="text-4xl md:text-5xl font-bold text-white group-hover:scale-110 transition-transform">
                  <AnimatedNumber end={stat.num} suffix={stat.suffix} />
                </div>
                <div className="text-blue-200 mt-2 text-sm md:text-base">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 relative overflow-hidden">
        {/* Background Image - Automotive Engineering */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=2000&q=80)'
          }}
        ></div>
        
        {/* Light Overlay */}
        <div className="absolute inset-0 bg-white/94"></div>
        
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(rgba(59, 130, 246, 0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59, 130, 246, 0.5) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px'
          }}></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <FadeInSection>
            <div className="text-center mb-20">
              <span className="text-blue-600 font-semibold tracking-wider uppercase text-sm">Who We Are</span>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-6">About Long-Scale</h2>
              <div className="w-24 h-1.5 bg-gradient-to-r from-blue-600 to-blue-400 mx-auto rounded-full"></div>
            </div>
          </FadeInSection>
          
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <FadeInSection>
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-6">Building Global Success Stories</h3>
                <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                  Long-Scale is a global engineering and consulting firm dedicated to helping businesses expand internationally and deliver complex projects successfully. With decades of experience across automotive, manufacturing, and technology sectors, we bring unparalleled expertise to every engagement.
                </p>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Our team of experienced professionals combines deep industry knowledge with local market insights to deliver tailored solutions that drive measurable results.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 text-blue-600">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="font-medium">ISO Certified</span>
                  </div>
                  <div className="flex items-center gap-2 text-blue-600">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="font-medium">Global Team</span>
                  </div>
                </div>
              </div>
            </FadeInSection>
            
            <FadeInSection>
              <div className="bg-gradient-to-br from-blue-900 to-indigo-900 rounded-3xl p-10 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/20 rounded-full blur-2xl"></div>
                <h4 className="text-2xl font-bold mb-8 relative">Our Core Values</h4>
                <ul className="space-y-6 relative">
                  {[
                    { title: 'Excellence', desc: 'Delivering quality in every project we undertake' },
                    { title: 'Integrity', desc: 'Building trust through transparency and honesty' },
                    { title: 'Innovation', desc: 'Embracing new technologies and methodologies' },
                    { title: 'Partnership', desc: 'Working alongside our clients as one unified team' },
                  ].map((value, i) => (
                    <li key={i} className="flex items-start group">
                      <span className="flex-shrink-0 w-8 h-8 bg-blue-500/30 rounded-lg flex items-center justify-center mr-4 group-hover:bg-blue-500/50 transition-colors">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </span>
                      <div>
                        <span className="font-semibold text-lg">{value.title}:</span>
                        <span className="text-blue-100 ml-2">{value.desc}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeInSection>
          </div>

          {/* Mission & Vision */}
          <div className="grid md:grid-cols-2 gap-8">
            <FadeInSection>
              <div className="bg-gray-50 p-8 rounded-2xl hover:shadow-xl transition-shadow border border-gray-100">
                <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                  <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h4 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h4>
                <p className="text-gray-600 text-lg leading-relaxed">
                  To empower businesses to succeed globally by providing comprehensive engineering, project management, and market entry solutions that create lasting value for our clients and communities.
                </p>
              </div>
            </FadeInSection>
            <FadeInView>
              <div className="bg-gray-50 p-8 rounded-2xl hover:shadow-xl transition-shadow border border-gray-100">
                <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                  <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <h4 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h4>
                <p className="text-gray-600 text-lg leading-relaxed">
                  To be the most trusted partner for companies expanding internationally, recognized globally for our expertise, reliability, and unwavering commitment to client success.
                </p>
              </div>
            </FadeInView>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 relative overflow-hidden">
        {/* Background Image - Manufacturing */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=2000&q=80)'
          }}
        ></div>
        
        {/* Light Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-gray-50/98 to-white/95"></div>
        
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-100 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <FadeInSection>
            <div className="text-center mb-20">
              <span className="text-blue-600 font-semibold tracking-wider uppercase text-sm">What We Offer</span>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-6">Our Services</h2>
              <div className="w-24 h-1.5 bg-gradient-to-r from-blue-600 to-blue-400 mx-auto rounded-full mb-6"></div>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                Comprehensive solutions tailored to your global expansion and engineering needs
              </p>
            </div>
          </FadeInSection>

          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {/* Global Market Entry */}
            <FadeInSection>
              <div className="group bg-white p-8 rounded-2xl border-2 border-gray-100 hover:border-blue-500 hover:shadow-2xl transition-all duration-300 h-full">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Global Market Entry</h3>
                <p className="text-gray-600 mb-6">Comprehensive support for entering new international markets with confidence.</p>
                <ul className="space-y-3">
                  {['Market Research & Strategy', 'Regulatory Compliance', 'Local Partnership Development', 'Supply Chain Setup', 'Talent Acquisition'].map((item) => (
                    <li key={item} className="flex items-center text-gray-700">
                      <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-3"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeInSection>

            {/* Engineering & Project Management */}
            <FadeInSection>
              <div className="group bg-white p-8 rounded-2xl border-2 border-gray-100 hover:border-blue-500 hover:shadow-2xl transition-all duration-300 h-full">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Engineering & Project Management</h3>
                <p className="text-gray-600 mb-6">End-to-end engineering and project delivery expertise you can rely on.</p>
                <ul className="space-y-3">
                  {['Engineering Design & Consulting', 'Quality Management Systems', 'Project Management Office (PMO)', 'Construction Management', 'EPC Services'].map((item) => (
                    <li key={item} className="flex items-center text-gray-700">
                      <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-3"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeInSection>
          </div>

          {/* Industry Focus */}
          <FadeInSection>
            <h3 className="text-2xl font-bold text-gray-900 mb-10 text-center">Industries We Serve</h3>
          </FadeInSection>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Automotive OEM', icon: '🚗', desc: 'Vehicle manufacturers worldwide' },
              { name: 'Automotive Components', icon: '⚙️', desc: 'Parts & systems suppliers' },
              { name: 'Smart Manufacturing', icon: '🏭', desc: 'Industry 4.0 solutions' },
              { name: 'AI Global Solutions', icon: '🤖', desc: 'AI & technology expansion' },
            ].map((industry, i) => (
              <FadeInSection key={i}>
                <div className="group bg-white border-2 border-gray-100 rounded-2xl p-8 text-center hover:border-blue-500 hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <div className="text-5xl mb-4 group-hover:scale-125 transition-transform">{industry.icon}</div>
                  <div className="font-bold text-gray-900 mb-2">{industry.name}</div>
                  <div className="text-sm text-gray-500">{industry.desc}</div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section id="case-studies" className="py-24 relative overflow-hidden">
        {/* Background Image - Automotive */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2000&q=80)'
          }}
        ></div>
        
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-white/92"></div>
        
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(rgba(59, 130, 246, 0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59, 130, 246, 0.5) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <FadeInSection>
            <div className="text-center mb-20">
              <span className="text-blue-600 font-semibold tracking-wider uppercase text-sm">Success Stories</span>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-6">Case Studies</h2>
              <div className="w-24 h-1.5 bg-gradient-to-r from-blue-600 to-blue-400 mx-auto rounded-full mb-6"></div>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                Real results from our global client engagements
              </p>
            </div>
          </FadeInSection>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                category: 'GLOBAL MARKET ENTRY',
                title: 'Saudi Arabia Expansion',
                desc: 'Successfully guided an automotive components manufacturer through market entry in Saudi Arabia, including regulatory compliance and local partnership establishment.',
                location: 'Saudi Arabia',
                duration: '18 months',
                icon: '🇸🇦'
              },
              {
                category: 'ENGINEERING',
                title: 'Smart Factory Implementation',
                desc: 'Led the design and construction of a state-of-the-art smart manufacturing facility with integrated AI systems and advanced automation.',
                location: 'Germany',
                duration: '24 months',
                icon: '🏭'
              },
              {
                category: 'AI SOLUTIONS',
                title: 'AI Platform European Launch',
                desc: 'Supported an AI company\'s expansion into European markets with full GDPR compliance and local team building.',
                location: 'Europe',
                duration: '12 months',
                icon: '🤖'
              },
            ].map((caseItem, i) => (
              <FadeInSection key={i}>
                <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
                  <div className="h-52 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 opacity-20" style={{
                      backgroundImage: 'radial-gradient(circle at 30% 50%, white 1px, transparent 1px)',
                      backgroundSize: '20px 20px'
                    }}></div>
                    <span className="text-7xl group-hover:scale-125 transition-transform duration-300">{caseItem.icon}</span>
                  </div>
                  <div className="p-6">
                    <div className="text-xs font-bold text-blue-600 mb-2 tracking-wider">{caseItem.category}</div>
                    <h4 className="text-xl font-bold text-gray-900 mb-3">{caseItem.title}</h4>
                    <p className="text-gray-600 mb-4 text-sm leading-relaxed">{caseItem.desc}</p>
                    <div className="flex items-center text-sm text-gray-500 pt-4 border-t border-gray-100">
                      <span className="mr-4 flex items-center"><span className="mr-1">📍</span> {caseItem.location}</span>
                      <span className="flex items-center"><span className="mr-1">⏱️</span> {caseItem.duration}</span>
                    </div>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section id="partners" className="py-24 relative overflow-hidden">
        {/* Background Image - Global Partnership */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2000&q=80)'
          }}
        ></div>
        
        {/* Light Overlay */}
        <div className="absolute inset-0 bg-gray-50/96"></div>
        
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-50 rounded-full blur-2xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-indigo-50 rounded-full blur-2xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <FadeInSection>
            <div className="text-center mb-20">
              <span className="text-blue-600 font-semibold tracking-wider uppercase text-sm">Trusted Network</span>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-6">Our Partners</h2>
              <div className="w-24 h-1.5 bg-gradient-to-r from-blue-600 to-blue-400 mx-auto rounded-full mb-6"></div>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                Trusted by leading companies and institutions worldwide
              </p>
            </div>
          </FadeInSection>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              { title: 'Clients & Suppliers', desc: 'Working with Fortune 500 companies and innovative startups across automotive, technology, and manufacturing sectors.' },
              { title: 'Service Partners', desc: 'Strategic alliances with leading consulting, legal, and financial service providers globally.' },
              { title: 'Government & Institutions', desc: 'Collaborating with government agencies and industry associations to facilitate cross-border investments.' },
            ].map((partner, i) => (
              <FadeInSection key={i}>
                <div className="bg-white p-8 rounded-2xl border border-gray-200 hover:border-blue-500 hover:shadow-lg transition-all">
                  <h4 className="text-xl font-bold text-blue-900 mb-4">{partner.title}</h4>
                  <p className="text-gray-600">{partner.desc}</p>
                </div>
              </FadeInSection>
            ))}
          </div>

          {/* Logo Placeholder */}
          <FadeInSection>
            <div className="bg-white border-2 border-dashed border-gray-300 rounded-2xl p-16 text-center hover:border-blue-400 transition-colors">
              <div className="text-gray-400 text-lg mb-2">Partner logos will be displayed here</div>
              <div className="text-gray-400 text-sm">Contact us to become a partner</div>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 relative overflow-hidden">
        {/* Background Image - Global Business */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=80)'
          }}
        ></div>
        
        {/* Dark Overlay with Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-blue-900/88 to-slate-900/90"></div>
        
        {/* Geometric Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(rgba(255, 255, 255, 0.15) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 255, 255, 0.15) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}></div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-20 w-48 h-48 border border-white/10 rounded-full animate-pulse"></div>
          <div className="absolute bottom-20 left-20 w-64 h-64 border border-white/10 rotate-45 animate-pulse" style={{animationDelay: '1s'}}></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-white">
          <FadeInSection>
            <div className="text-center mb-20">
              <span className="text-blue-300 font-semibold tracking-wider uppercase text-sm">Let's Talk</span>
              <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">Get In Touch</h2>
              <div className="w-24 h-1.5 bg-blue-400 mx-auto rounded-full mb-6"></div>
              <p className="text-blue-200 max-w-2xl mx-auto text-lg">
                Ready to expand globally? Let's discuss how we can help you succeed.
              </p>
            </div>
          </FadeInSection>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <FadeInSection>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2 text-blue-100">Name *</label>
                      <input 
                        type="text" 
                        className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400/50 text-white placeholder-blue-200/60 transition-all"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2 text-blue-100">Company *</label>
                      <input 
                        type="text" 
                        className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400/50 text-white placeholder-blue-200/60 transition-all"
                        placeholder="Company name"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-blue-100">Email *</label>
                    <input 
                      type="email" 
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400/50 text-white placeholder-blue-200/60 transition-all"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-blue-100">Service Interest</label>
                    <select className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400/50 text-white transition-all">
                      <option value="" className="text-gray-900">Select a service</option>
                      <option value="market-entry" className="text-gray-900">Global Market Entry</option>
                      <option value="engineering" className="text-gray-900">Engineering & Project Management</option>
                      <option value="both" className="text-gray-900">Both Services</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-blue-100">Message</label>
                    <textarea 
                      rows={4}
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400/50 text-white placeholder-blue-200/60 transition-all resize-none"
                      placeholder="Tell us about your project..."
                    ></textarea>
                  </div>
                  <button 
                    type="submit"
                    className="w-full py-4 bg-white text-blue-900 font-bold rounded-lg hover:bg-blue-50 transition-all transform hover:scale-[1.02] shadow-lg"
                  >
                    Send Message →
                  </button>
                </form>
              </div>
            </FadeInSection>

            {/* Contact Info */}
            <FadeInSection>
              <div className="space-y-8">
                <div>
                  <h4 className="text-2xl font-bold mb-6">Global Footprint</h4>
                  <p className="text-blue-200 mb-8 text-lg leading-relaxed">
                    With offices across 6 continents, we provide local expertise with global reach. Wherever you need to be, we're already there.
                  </p>
                  <div className="space-y-6">
                    <div className="flex items-start group">
                      <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mr-4 group-hover:bg-white/20 transition-colors">
                        <span className="text-2xl">📍</span>
                      </div>
                      <div>
                        <div className="font-semibold text-lg">China Headquarters</div>
                        <div className="text-blue-200">Xinhua Garden, Shanghai</div>
                      </div>
                    </div>
                    <div className="flex items-start group">
                      <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mr-4 group-hover:bg-white/20 transition-colors">
                        <span className="text-2xl">📧</span>
                      </div>
                      <div>
                        <div className="font-semibold text-lg">Email</div>
                        <div className="text-blue-200">info@long-scale.com</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-1">
              <h5 className="text-2xl font-bold mb-4">LONG-SCALE</h5>
              <p className="text-gray-400 leading-relaxed">
                Global engineering and market entry solutions for businesses expanding internationally.
              </p>
            </div>
            <div>
              <h6 className="font-semibold mb-4 text-lg">Services</h6>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#services" className="hover:text-white transition-colors">Global Market Entry</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Engineering Services</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Project Management</a></li>
              </ul>
            </div>
            <div>
              <h6 className="font-semibold mb-4 text-lg">Company</h6>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#case-studies" className="hover:text-white transition-colors">Case Studies</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h6 className="font-semibold mb-4 text-lg">Connect</h6>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-white transition-colors">WeChat</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-500">
            <p>© 2026 Long-Scale. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}

// 修复组件名
function FadeInView({ children }: { children: React.ReactNode }) {
  return <FadeInSection>{children}</FadeInSection>
}
