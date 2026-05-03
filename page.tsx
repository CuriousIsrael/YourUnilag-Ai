'use client'

import { useState, useEffect } from 'react'
import dynamic from 'next/dynamic'
import ChatInterface from './components/ChatInterface'
import {
  BookOpen, Utensils, Bus, Briefcase, Map,
  GraduationCap, Star, Zap, ChevronRight,
  ExternalLink, Clock, DollarSign, Wifi,
  Phone, MessageSquare, TrendingUp, Shield,
  X, Menu, Home as HomeIcon, Search
} from 'lucide-react'
import { UNILAG_LOCATIONS, TYPE_CONFIG, LocationType } from './data/locations'

// Dynamic import for map (SSR disabled - Leaflet requires window)
const UnilagMap = dynamic(() => import('./components/UnilagMap'), {
  ssr: false,
  loading: () => (
    <div
      className="flex items-center justify-center rounded-xl"
      style={{ height: '380px', background: '#0A1A10', border: '1px solid rgba(0,166,81,0.2)' }}
    >
      <div className="text-center">
        <div className="w-8 h-8 border-2 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
        <p className="text-sm" style={{ color: '#6B8F7A' }}>Loading live map...</p>
      </div>
    </div>
  )
})

type Tab = 'home' | 'chat' | 'map' | 'resources'

const ACADEMIC_RESOURCES = [
  {
    name: 'Library Genesis',
    desc: 'Free textbooks & research papers',
    url: 'https://libgen.is',
    emoji: '📖',
    tag: 'Books'
  },
  {
    name: 'Google Scholar',
    desc: 'Academic papers & citations',
    url: 'https://scholar.google.com',
    emoji: '🔬',
    tag: 'Research'
  },
  {
    name: 'OpenDOAR',
    desc: 'Open access academic repositories',
    url: 'https://v2.sherpa.ac.uk/opendoar/',
    emoji: '🌐',
    tag: 'Research'
  },
  {
    name: 'freeCodeCamp',
    desc: 'Learn coding for free — get certified',
    url: 'https://www.freecodecamp.org',
    emoji: '💻',
    tag: 'Tech Skills'
  },
  {
    name: 'Coursera (Audit)',
    desc: 'Top university courses free to audit',
    url: 'https://www.coursera.org',
    emoji: '🎓',
    tag: 'Courses'
  },
  {
    name: 'MIT OpenCourseWare',
    desc: 'MIT lecture notes, exams, videos',
    url: 'https://ocw.mit.edu',
    emoji: '🏛️',
    tag: 'University'
  },
  {
    name: 'Khan Academy',
    desc: 'Maths, sciences, economics — free',
    url: 'https://www.khanacademy.org',
    emoji: '📐',
    tag: 'Foundation'
  },
  {
    name: 'Academia.edu',
    desc: 'Share & discover research papers',
    url: 'https://www.academia.edu',
    emoji: '📑',
    tag: 'Research'
  },
  {
    name: 'UNILAG e-Library',
    desc: 'University digital library portal',
    url: 'https://www.unilag.edu.ng/library',
    emoji: '🏫',
    tag: 'UNILAG'
  },
  {
    name: 'YouTube EDU',
    desc: '3Blue1Brown, CrashCourse & more',
    url: 'https://www.youtube.com/education',
    emoji: '▶️',
    tag: 'Videos'
  },
  {
    name: 'Sci-Hub Alternative',
    desc: 'Unpaywall — free legal paper access',
    url: 'https://unpaywall.org',
    emoji: '🔓',
    tag: 'Papers'
  },
  {
    name: 'Brilliant.org',
    desc: 'Interactive STEM problem solving',
    url: 'https://brilliant.org',
    emoji: '💡',
    tag: 'STEM'
  },
]

const HUSTLE_TIPS = [
  { emoji: '🎨', title: 'Graphic Design', desc: 'Use Canva free + sell on Instagram. Start at ₦3k per logo.', earning: '₦20k–₦100k/month' },
  { emoji: '✍️', title: 'Content Writing', desc: 'Write for blogs, social media. Join Fiverr free.', earning: '₦15k–₦80k/month' },
  { emoji: '📱', title: 'Social Media Mgmt', desc: 'Manage Instagram/Twitter for SMEs around Lagos.', earning: '₦20k–₦60k/month' },
  { emoji: '👨‍🏫', title: 'Tutoring', desc: 'Teach JSS/SS students. ₦3k–₦10k per hour session.', earning: '₦30k–₦120k/month' },
  { emoji: '🛍️', title: 'Thrift Fashion', desc: 'Buy from Yaba bend-down-select, sell online at profit.', earning: '₦15k–₦50k/month' },
  { emoji: '📸', title: 'Photography', desc: 'Events, portraits, products. Canon/phone is enough.', earning: '₦20k–₦200k/month' },
  { emoji: '💻', title: 'Web Development', desc: 'Learn React/WordPress free, charge ₦50k per site.', earning: '₦50k–₦300k/month' },
  { emoji: '🤝', title: 'Campus Ambassador', desc: 'MTN, Flutterwave, Paystack, PiggyVest pay for referrals.', earning: '₦10k–₦40k/month' },
]

const STATS = [
  { value: '50+', label: 'Food Vendors Mapped', emoji: '🍽️' },
  { value: 'FREE', label: 'Campus Shuttle', emoji: '🚌' },
  { value: '₦0', label: 'Cost to Use', emoji: '💰' },
  { value: '24/7', label: 'AI Available', emoji: '🤖' },
]

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<Tab>('home')
  const [mapFilter, setMapFilter] = useState<LocationType | 'all'>('all')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [currentTime, setCurrentTime] = useState('')
  const [resourceFilter, setResourceFilter] = useState('All')

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setCurrentTime(now.toLocaleTimeString('en-NG', {
        hour: '2-digit', minute: '2-digit',
        timeZone: 'Africa/Lagos'
      }))
    }
    updateTime()
    const interval = setInterval(updateTime, 60000)
    return () => clearInterval(interval)
  }, [])

  const filteredLocations = UNILAG_LOCATIONS.filter(loc => {
    const matchesFilter = mapFilter === 'all' || loc.type === mapFilter
    const matchesSearch = !searchQuery ||
      loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loc.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loc.tags?.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesFilter && matchesSearch
  })

  const resourceTags = ['All', ...Array.from(new Set(ACADEMIC_RESOURCES.map(r => r.tag)))]
  const filteredResources = resourceFilter === 'All'
    ? ACADEMIC_RESOURCES
    : ACADEMIC_RESOURCES.filter(r => r.tag === resourceFilter)

  const NAV_ITEMS = [
    { id: 'home' as Tab, icon: HomeIcon, label: 'Home' },
    { id: 'chat' as Tab, icon: MessageSquare, label: 'AI Chat' },
    { id: 'map' as Tab, icon: Map, label: 'Live Map' },
    { id: 'resources' as Tab, icon: BookOpen, label: 'Resources' },
  ]

  return (
    <div className="min-h-screen grid-bg" style={{ background: 'var(--darker)' }}>
      {/* Top nav bar */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-3"
        style={{
          background: 'rgba(5,8,5,0.85)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(0,166,81,0.15)',
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center pulse-ring"
            style={{ background: 'linear-gradient(135deg, #00A651, #007A3D)' }}
          >
            <span className="text-white font-bold text-sm" style={{ fontFamily: 'var(--font-display)' }}>U</span>
          </div>
          <div>
            <h1 className="font-bold text-sm leading-none" style={{ fontFamily: 'var(--font-display)', color: '#E8F5EE' }}>
              UniAgent
            </h1>
            <p className="text-xs" style={{ color: '#6B8F7A' }}>UNILAG AI Assistant</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 px-2 py-1 rounded-full text-xs" style={{ background: 'rgba(0,166,81,0.1)', border: '1px solid rgba(0,166,81,0.3)', color: '#00FF88' }}>
            <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span>Live</span>
          </div>
          {currentTime && (
            <div className="text-xs hidden sm:block" style={{ color: '#6B8F7A' }}>
              🕐 {currentTime} WAT
            </div>
          )}
        </div>
      </nav>

      {/* Main content area */}
      <div className="pt-14 pb-20">
        {/* HOME TAB */}
        {activeTab === 'home' && (
          <div>
            {/* Hero */}
            <div className="hero-gradient px-4 pt-8 pb-6 text-center relative overflow-hidden">
              {/* Floating particles */}
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="particle"
                  style={{
                    left: `${15 + i * 15}%`,
                    animationDuration: `${8 + i * 2}s`,
                    animationDelay: `${i * 1.5}s`,
                    width: i % 2 === 0 ? '3px' : '5px',
                    height: i % 2 === 0 ? '3px' : '5px',
                  }}
                />
              ))}

              <div className="relative z-10">
                <div
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs mb-4"
                  style={{
                    background: 'rgba(0,166,81,0.15)',
                    border: '1px solid rgba(0,166,81,0.3)',
                    color: '#00FF88'
                  }}
                >
                  <Zap size={12} />
                  <span>Powered by Groq LLaMA 3.3 — Zero to Agent 2026</span>
                </div>

                <h2
                  className="text-4xl sm:text-5xl font-bold mb-3 leading-tight"
                  style={{
                    fontFamily: 'var(--font-display)',
                    background: 'linear-gradient(135deg, #E8F5EE 0%, #00FF88 50%, #00A651 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Your UNILAG<br />AI Survival Kit
                </h2>

                <p className="text-sm sm:text-base mb-6 max-w-sm mx-auto" style={{ color: '#6B8F7A', lineHeight: 1.6 }}>
                  Cheap food spots, free transport, academic resources & side hustles — all in one AI agent for Lagos students.
                </p>

                <div className="flex gap-3 justify-center flex-wrap">
                  <button
                    onClick={() => setActiveTab('chat')}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all hover:scale-105"
                    style={{
                      background: 'linear-gradient(135deg, #00A651, #007A3D)',
                      color: '#fff',
                      boxShadow: '0 4px 20px rgba(0,166,81,0.4)',
                      fontFamily: 'var(--font-display)',
                    }}
                  >
                    <MessageSquare size={16} />
                    Chat with AI
                  </button>
                  <button
                    onClick={() => setActiveTab('map')}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all hover:scale-105"
                    style={{
                      background: 'rgba(0,166,81,0.1)',
                      border: '1px solid rgba(0,166,81,0.3)',
                      color: '#00FF88',
                      fontFamily: 'var(--font-display)',
                    }}
                  >
                    <Map size={16} />
                    Live Map
                  </button>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="px-4 py-4 grid grid-cols-4 gap-2">
              {STATS.map((stat, i) => (
                <div
                  key={i}
                  className="glass-card text-center p-3 rounded-xl"
                  style={{ border: '1px solid rgba(0,166,81,0.15)' }}
                >
                  <div className="text-xl mb-1">{stat.emoji}</div>
                  <div className="font-bold text-sm" style={{ color: '#00FF88', fontFamily: 'var(--font-display)' }}>{stat.value}</div>
                  <div className="text-xs leading-tight" style={{ color: '#6B8F7A' }}>{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Feature cards */}
            <div className="px-4 py-2">
              <h3 className="font-bold text-base mb-3" style={{ fontFamily: 'var(--font-display)', color: '#E8F5EE' }}>
                What Can I Help You With?
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  {
                    emoji: '🍽️', title: 'Cheap Food', desc: 'Mama puts, bukas, canteens from ₦200',
                    color: '#FF6B35', tab: 'map' as Tab, filter: 'food' as LocationType,
                    detail: 'Find the cheapest food near you on campus'
                  },
                  {
                    emoji: '🚌', title: 'Free Transport', desc: 'Free campus shuttle + danfo routes',
                    color: '#00B4D8', tab: 'map' as Tab, filter: 'transport' as LocationType,
                    detail: 'Navigate UNILAG & Lagos affordably'
                  },
                  {
                    emoji: '📚', title: 'Free Academics', desc: 'Textbooks, research, past questions',
                    color: '#7B2FBE', tab: 'resources' as Tab, filter: undefined,
                    detail: '12+ free platforms for sharp results'
                  },
                  {
                    emoji: '💼', title: 'Side Hustles', desc: 'Make ₦20k–₦200k monthly as student',
                    color: '#FFD700', tab: 'chat' as Tab, filter: undefined,
                    detail: 'Ask AI for your personalized hustle plan'
                  },
                ].map((card, i) => (
                  <button
                    key={i}
                    className="category-card glass-card text-left p-4 rounded-xl"
                    style={{ border: `1px solid ${card.color}22` }}
                    onClick={() => {
                      setActiveTab(card.tab)
                      if (card.filter) setMapFilter(card.filter)
                    }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-3"
                      style={{ background: `${card.color}20`, border: `1px solid ${card.color}40` }}
                    >
                      {card.emoji}
                    </div>
                    <h4 className="font-bold text-sm mb-1" style={{ fontFamily: 'var(--font-display)', color: '#E8F5EE' }}>
                      {card.title}
                    </h4>
                    <p className="text-xs leading-snug" style={{ color: '#6B8F7A' }}>{card.desc}</p>
                    <div className="flex items-center gap-1 mt-2 text-xs" style={{ color: card.color }}>
                      <span>Explore</span>
                      <ChevronRight size={12} />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Hustle preview */}
            <div className="px-4 py-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-base" style={{ fontFamily: 'var(--font-display)', color: '#E8F5EE' }}>
                  💼 Top Student Hustles
                </h3>
                <button
                  onClick={() => setActiveTab('chat')}
                  className="text-xs flex items-center gap-1"
                  style={{ color: '#00A651' }}
                >
                  Ask AI <ChevronRight size={12} />
                </button>
              </div>
              <div className="space-y-2">
                {HUSTLE_TIPS.slice(0, 4).map((tip, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-3 rounded-xl"
                    style={{ background: 'rgba(15,31,21,0.6)', border: '1px solid rgba(0,166,81,0.12)' }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                      style={{ background: 'rgba(0,166,81,0.1)', border: '1px solid rgba(0,166,81,0.2)' }}
                    >
                      {tip.emoji}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold text-sm" style={{ color: '#E8F5EE' }}>{tip.title}</h4>
                        <span className="text-xs font-bold flex-shrink-0 ml-2" style={{ color: '#00FF88' }}>{tip.earning}</span>
                      </div>
                      <p className="text-xs mt-0.5 truncate" style={{ color: '#6B8F7A' }}>{tip.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={() => setActiveTab('chat')}
                className="w-full mt-3 py-2.5 rounded-xl text-sm font-semibold transition-all hover:scale-[1.01]"
                style={{
                  background: 'rgba(255,215,0,0.1)',
                  border: '1px solid rgba(255,215,0,0.3)',
                  color: '#FFD700',
                  fontFamily: 'var(--font-display)',
                }}
              >
                🤖 Get Your Personal Hustle Plan →
              </button>
            </div>

            {/* Emergency info */}
            <div className="px-4 pb-6">
              <div
                className="p-4 rounded-xl"
                style={{ background: 'rgba(255,80,80,0.05)', border: '1px solid rgba(255,80,80,0.2)' }}
              >
                <h4 className="font-bold text-sm mb-2 flex items-center gap-2" style={{ color: '#FF6B6B', fontFamily: 'var(--font-display)' }}>
                  <Shield size={14} />
                  Emergency Numbers
                </h4>
                <div className="grid grid-cols-2 gap-2 text-xs" style={{ color: '#E8F5EE' }}>
                  <div>📞 UNILAG Security: <strong>01-8974768</strong></div>
                  <div>🏥 UNILAG Medical: <strong>08033100001</strong></div>
                  <div>🚒 Lagos Fire: <strong>767</strong></div>
                  <div>🚔 Nigeria Police: <strong>112</strong></div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CHAT TAB */}
        {activeTab === 'chat' && (
          <div
            className="flex flex-col"
            style={{ height: 'calc(100vh - 112px)' }}
          >
            <div
              className="px-4 py-3 flex items-center gap-3"
              style={{ borderBottom: '1px solid rgba(0,166,81,0.15)' }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                style={{
                  background: 'linear-gradient(135deg, rgba(0,166,81,0.3), rgba(0,122,61,0.2))',
                  border: '1px solid rgba(0,166,81,0.4)',
                  boxShadow: '0 0 15px rgba(0,166,81,0.2)',
                }}
              >
                🤖
              </div>
              <div>
                <h3 className="font-bold text-sm" style={{ fontFamily: 'var(--font-display)', color: '#E8F5EE' }}>
                  UniAgent AI
                </h3>
                <div className="flex items-center gap-1 text-xs" style={{ color: '#00FF88' }}>
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  Online · Knows UNILAG deeply
                </div>
              </div>
            </div>
            <div className="flex-1" style={{ minHeight: 0 }}>
              <ChatInterface />
            </div>
          </div>
        )}

        {/* MAP TAB */}
        {activeTab === 'map' && (
          <div className="px-4 py-4">
            <div className="mb-4">
              <h3 className="font-bold text-lg mb-1" style={{ fontFamily: 'var(--font-display)', color: '#E8F5EE' }}>
                🗺️ UNILAG Live Map
              </h3>
              <p className="text-xs" style={{ color: '#6B8F7A' }}>
                Real locations: food, transport, study & hustle spots
              </p>
            </div>

            {/* Search */}
            <div
              className="flex items-center gap-2 px-3 py-2 rounded-xl mb-3"
              style={{ background: 'rgba(15,31,21,0.8)', border: '1px solid rgba(0,166,81,0.2)' }}
            >
              <Search size={14} style={{ color: '#6B8F7A' }} />
              <input
                type="text"
                placeholder="Search locations..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="flex-1 bg-transparent text-sm"
                style={{ color: '#E8F5EE', outline: 'none', border: 'none' }}
              />
            </div>

            {/* Filter tabs */}
            <div className="flex gap-2 mb-4 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
              <button
                onClick={() => setMapFilter('all')}
                className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${mapFilter === 'all' ? 'tab-active' : ''}`}
                style={mapFilter === 'all' ? {} : {
                  background: 'rgba(15,31,21,0.8)',
                  border: '1px solid rgba(0,166,81,0.2)',
                  color: '#6B8F7A'
                }}
              >
                🌍 All ({UNILAG_LOCATIONS.length})
              </button>
              {Object.entries(TYPE_CONFIG).map(([type, config]) => {
                const count = UNILAG_LOCATIONS.filter(l => l.type === type).length
                return (
                  <button
                    key={type}
                    onClick={() => setMapFilter(type as LocationType)}
                    className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-1 ${mapFilter === type ? 'tab-active' : ''}`}
                    style={mapFilter === type ? {} : {
                      background: 'rgba(15,31,21,0.8)',
                      border: '1px solid rgba(0,166,81,0.2)',
                      color: '#6B8F7A'
                    }}
                  >
                    <span>{config.emoji}</span>
                    <span>{config.label} ({count})</span>
                  </button>
                )
              })}
            </div>

            {/* Map */}
            <div className="mb-4">
              <UnilagMap activeFilter={mapFilter} />
              <p className="text-xs mt-2 text-center" style={{ color: '#6B8F7A' }}>
                Tap markers on the map for details · Powered by OpenStreetMap (FREE)
              </p>
            </div>

            {/* Location list */}
            <h4 className="font-bold text-sm mb-3" style={{ fontFamily: 'var(--font-display)', color: '#E8F5EE' }}>
              📍 {filteredLocations.length} Locations Found
            </h4>
            <div className="space-y-3">
              {filteredLocations.map(loc => {
                const config = TYPE_CONFIG[loc.type]
                return (
                  <div
                    key={loc.id}
                    className="glass-card p-4 rounded-xl"
                    style={{ border: `1px solid ${config.borderColor}` }}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                        style={{ background: config.bgColor, border: `1px solid ${config.borderColor}` }}
                      >
                        {config.emoji}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h5 className="font-semibold text-sm leading-tight" style={{ color: '#E8F5EE' }}>
                            {loc.name}
                          </h5>
                          {loc.isOpen !== undefined && (
                            <span
                              className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 ${loc.isOpen ? 'status-open' : 'status-closed'}`}
                            >
                              {loc.isOpen ? '● Open' : '● Closed'}
                            </span>
                          )}
                        </div>
                        <p className="text-xs mt-1 leading-snug" style={{ color: '#6B8F7A' }}>
                          {loc.description}
                        </p>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {loc.priceRange && (
                            <span className="price-badge text-xs px-2 py-0.5 rounded-full">
                              💰 {loc.priceRange}
                            </span>
                          )}
                          {loc.hours && (
                            <span className="text-xs px-2 py-0.5 rounded-full flex items-center gap-1" style={{ background: 'rgba(0,166,81,0.1)', border: '1px solid rgba(0,166,81,0.2)', color: '#6B8F7A' }}>
                              <Clock size={10} />
                              {loc.hours.split('|')[0].trim()}
                            </span>
                          )}
                        </div>
                        {loc.tips && (
                          <div
                            className="mt-2 p-2 rounded-lg text-xs"
                            style={{ background: 'rgba(0,166,81,0.05)', borderLeft: '2px solid #00A651', color: '#6B8F7A' }}
                          >
                            💡 {loc.tips}
                          </div>
                        )}
                        {loc.tags && (
                          <div className="flex flex-wrap gap-1 mt-2">
                            {loc.tags.map(tag => (
                              <span
                                key={tag}
                                className="text-xs px-2 py-0.5 rounded-full"
                                style={{ background: 'rgba(0,166,81,0.08)', color: '#6B8F7A', border: '1px solid rgba(0,166,81,0.15)' }}
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* RESOURCES TAB */}
        {activeTab === 'resources' && (
          <div className="px-4 py-4">
            <div className="mb-4">
              <h3 className="font-bold text-lg mb-1" style={{ fontFamily: 'var(--font-display)', color: '#E8F5EE' }}>
                📚 Free Academic Resources
              </h3>
              <p className="text-xs" style={{ color: '#6B8F7A' }}>
                Verified free resources for UNILAG students — zero cost, maximum grade
              </p>
            </div>

            {/* Filter */}
            <div className="flex gap-2 mb-4 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
              {resourceTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => setResourceFilter(tag)}
                  className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${resourceFilter === tag ? 'tab-active' : ''}`}
                  style={resourceFilter === tag ? {} : {
                    background: 'rgba(15,31,21,0.8)',
                    border: '1px solid rgba(0,166,81,0.2)',
                    color: '#6B8F7A'
                  }}
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Resource grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {filteredResources.map((res, i) => (
                <a
                  key={i}
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card p-4 rounded-xl flex items-start gap-3 group transition-all hover:scale-[1.02]"
                  style={{ border: '1px solid rgba(0,166,81,0.15)', textDecoration: 'none' }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                    style={{ background: 'rgba(0,166,81,0.1)', border: '1px solid rgba(0,166,81,0.2)' }}
                  >
                    {res.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold text-sm" style={{ color: '#E8F5EE' }}>{res.name}</h4>
                      <ExternalLink size={12} style={{ color: '#00A651', flexShrink: 0 }} />
                    </div>
                    <p className="text-xs mt-1" style={{ color: '#6B8F7A' }}>{res.desc}</p>
                    <span
                      className="inline-block text-xs px-2 py-0.5 rounded-full mt-2"
                      style={{ background: 'rgba(0,166,81,0.1)', border: '1px solid rgba(0,166,81,0.2)', color: '#00A651' }}
                    >
                      {res.tag}
                    </span>
                  </div>
                </a>
              ))}
            </div>

            {/* Side hustles section */}
            <div className="mb-4">
              <h3 className="font-bold text-base mb-1" style={{ fontFamily: 'var(--font-display)', color: '#E8F5EE' }}>
                💼 Student Side Hustles Guide
              </h3>
              <p className="text-xs mb-4" style={{ color: '#6B8F7A' }}>
                Real income opportunities for UNILAG students
              </p>
              <div className="space-y-3">
                {HUSTLE_TIPS.map((tip, i) => (
                  <div
                    key={i}
                    className="glass-card p-4 rounded-xl"
                    style={{ border: '1px solid rgba(255,215,0,0.1)' }}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                        style={{ background: 'rgba(255,215,0,0.1)', border: '1px solid rgba(255,215,0,0.2)' }}
                      >
                        {tip.emoji}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-semibold text-sm" style={{ color: '#E8F5EE' }}>{tip.title}</h4>
                          <span className="text-xs font-bold" style={{ color: '#00FF88' }}>{tip.earning}</span>
                        </div>
                        <p className="text-xs" style={{ color: '#6B8F7A' }}>{tip.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Scholarships */}
            <div
              className="p-4 rounded-xl mb-4"
              style={{ background: 'rgba(0,166,81,0.08)', border: '1px solid rgba(0,166,81,0.2)' }}
            >
              <h4 className="font-bold text-sm mb-3 flex items-center gap-2" style={{ fontFamily: 'var(--font-display)', color: '#00FF88' }}>
                🏆 Nigerian Student Scholarships
              </h4>
              <div className="space-y-2 text-sm" style={{ color: '#E8F5EE' }}>
                {[
                  { name: 'TETFund Scholarship', desc: 'Federal government — apply via your faculty' },
                  { name: 'MTN Foundation', desc: 'Science & Technology students, ₦200k/year' },
                  { name: 'Dangote Foundation', desc: 'Academic excellence scholarship' },
                  { name: 'Shell PTDF', desc: 'Oil & Gas, Engineering focus' },
                  { name: 'Chevron Scholarship', desc: 'Science/Engineering students' },
                  { name: 'NELFUND Student Loan', desc: 'Federal student loan — apply at nelfund.gov.ng' },
                ].map((s, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <span style={{ color: '#FFD700', flexShrink: 0 }}>★</span>
                    <div>
                      <strong style={{ color: '#E8F5EE' }}>{s.name}</strong>
                      <span style={{ color: '#6B8F7A' }}> — {s.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={() => setActiveTab('chat')}
                className="mt-3 w-full py-2 rounded-xl text-sm font-semibold"
                style={{
                  background: 'rgba(0,166,81,0.2)',
                  border: '1px solid rgba(0,166,81,0.4)',
                  color: '#00FF88',
                  fontFamily: 'var(--font-display)',
                }}
              >
                🤖 Ask AI: How to Apply for Scholarships
              </button>
            </div>

            {/* Free banking */}
            <div
              className="p-4 rounded-xl"
              style={{ background: 'rgba(0,180,216,0.08)', border: '1px solid rgba(0,180,216,0.2)' }}
            >
              <h4 className="font-bold text-sm mb-3 flex items-center gap-2" style={{ fontFamily: 'var(--font-display)', color: '#00B4D8' }}>
                💳 Free Banking for Students (₦0 fees)
              </h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {[
                  { name: 'OPay', desc: '0% transfer fee', icon: '🟢' },
                  { name: 'PalmPay', desc: 'Free transfers + cashback', icon: '🔵' },
                  { name: 'Kuda Bank', desc: 'Free 25 transfers/month', icon: '🟣' },
                  { name: 'Moniepoint', desc: 'Free POS & transfers', icon: '🟠' },
                ].map((bank, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl"
                    style={{ background: 'rgba(0,180,216,0.06)', border: '1px solid rgba(0,180,216,0.15)' }}
                  >
                    <div className="text-lg mb-1">{bank.icon}</div>
                    <div className="font-semibold" style={{ color: '#E8F5EE' }}>{bank.name}</div>
                    <div style={{ color: '#6B8F7A' }}>{bank.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around px-2 py-2"
        style={{
          background: 'rgba(5,8,5,0.95)',
          backdropFilter: 'blur(20px)',
          borderTop: '1px solid rgba(0,166,81,0.15)',
        }}
      >
        {NAV_ITEMS.map(item => {
          const Icon = item.icon
          const isActive = activeTab === item.id
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="flex flex-col items-center gap-1 px-4 py-1.5 rounded-xl transition-all min-w-0"
              style={{
                background: isActive ? 'rgba(0,166,81,0.15)' : 'transparent',
                border: isActive ? '1px solid rgba(0,166,81,0.3)' : '1px solid transparent',
                flex: 1,
                maxWidth: '80px',
              }}
            >
              <Icon
                size={20}
                style={{ color: isActive ? '#00FF88' : '#6B8F7A' }}
              />
              <span
                className="text-xs font-medium"
                style={{
                  color: isActive ? '#00FF88' : '#6B8F7A',
                  fontFamily: 'var(--font-display)',
                }}
              >
                {item.label}
              </span>
            </button>
          )
        })}
      </nav>
    </div>
  )
}
