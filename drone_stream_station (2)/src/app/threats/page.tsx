"use client"

import React, { useState, useCallback } from 'react'

interface Threat {
  id: number
  type: string
  description: string
  confidence: number
  isVerified: boolean
  detectedAt: Date
  latitude: number
  longitude: number
  videoFeedId: string
}

const threats: Threat[] = [
  {
    id: 1,
    type: "WEAPON_DETECTION",
    description: "Potential firearm detected in individual's possession near facility perimeter",
    confidence: 0.873,
    isVerified: false,
    detectedAt: new Date(Date.now() - 23 * 60 * 1000),
    latitude: 6.4238,
    longitude: 3.4219,
    videoFeedId: "cam-0183",
  },
  {
    id: 2,
    type: "UNAUTHORIZED_ENTRY",
    description: "Individual breached secured perimeter via fence section at checkpoint Alpha-7",
    confidence: 0.941,
    isVerified: true,
    detectedAt: new Date(Date.now() - 60 * 60 * 1000),
    latitude: 6.4455,
    longitude: 3.3958,
    videoFeedId: "cam-0247",
  },
  {
    id: 3,
    type: "PIPELINE_DAMAGE",
    description: "Potential structural damage detected on pipeline section KM-47 via thermal imaging",
    confidence: 0.768,
    isVerified: false,
    detectedAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
    latitude: 7.2389,
    longitude: 4.1201,
    videoFeedId: "THM-091",
  },
  {
    id: 4,
    type: "CROWD_FORMATION",
    description: "Large gathering of 40+ individuals detected at market square during non-operational hours",
    confidence: 0.892,
    isVerified: true,
    detectedAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
    latitude: 12.0022,
    longitude: 8.5917,
    videoFeedId: "cam-0156",
  },
]

export default function ThreatsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')
  const [filteredThreats, setFilteredThreats] = useState<Threat[]>(threats)

  const formatTimeAgo = (date: Date) => {
    const now = new Date()
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60))

    if (diffInMinutes < 1) return "Just now"
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`

    const diffInHours = Math.floor(diffInMinutes / 60)
    if (diffInHours < 24) return `${diffInHours}h ago`

    const diffInDays = Math.floor(diffInHours / 24)
    return `${diffInDays}d ago`
  }

  const filterThreats = useCallback(() => {
    const filtered = threats.filter((threat) => {
      const matchesSearch = !searchTerm ||
        threat.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        threat.type.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesStatus = statusFilter === 'all' || 
        (statusFilter === 'verified' && threat.isVerified) ||
        (statusFilter === 'pending' && !threat.isVerified)

      const matchesType = typeFilter === 'all' || threat.type === typeFilter

      return matchesSearch && matchesStatus && matchesType
    })

    setFilteredThreats(filtered)
  }, [searchTerm, statusFilter, typeFilter])

  React.useEffect(() => {
    filterThreats()
  }, [filterThreats])

  const getThreatColors = (threat: Threat) => {
    if (threat.isVerified) {
      return "bg-green-500 bg-opacity-5 border-green-500 border-opacity-20"
    }
    if (threat.confidence >= 0.8) {
      return "bg-red-500 bg-opacity-5 border-red-500 border-opacity-20"
    }
    return "bg-orange-500 bg-opacity-5 border-orange-500 border-opacity-20"
  }

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.9) return "text-green-400"
    if (confidence >= 0.8) return "text-yellow-400"
    return "text-red-400"
  }

  const getTypeColor = (type: string) => {
    const colors: { [key: string]: string } = {
      "WEAPON_DETECTION": "bg-red-500",
      "UNAUTHORIZED_ENTRY": "bg-purple-500",
      "PIPELINE_DAMAGE": "bg-red-600",
      "CROWD_FORMATION": "bg-yellow-500",
      "HUMAN_DETECTION": "bg-blue-500",
      "VEHICLE_DETECTION": "bg-green-500",
      "BOAT_DETECTION": "bg-cyan-500",
      "SUSPICIOUS_BEHAVIOR": "bg-orange-500",
      "ABANDONED_OBJECT": "bg-gray-500",
      "LEAK_DETECTION": "bg-red-500",
      "EXCAVATION_ACTIVITY": "bg-brown-500"
    }
    return colors[type] || "bg-gray-500"
  }

  const totalThreats = threats.length
  const verifiedThreats = threats.filter(t => t.isVerified).length
  const pendingThreats = totalThreats - verifiedThreats
  const highConfidence = threats.filter(t => t.confidence >= 0.8).length
  const todayThreats = threats.filter(t => {
    const threatDate = new Date(t.detectedAt)
    const todayDate = new Date()
    return threatDate.toDateString() === todayDate.toDateString()
  }).length

  return (
    <div className="bg-darkbg text-gray-100 transition-colors duration-300">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 w-64 bg-card border-r border-gray-800 flex flex-col">
        <div className="flex items-center justify-between h-16 px-4 border-b border-gray-800">
          <h1 className="text-lg font-bold text-sky-400">
            <i className="fas fa-satellite-dish mr-2"></i>ISR C&C
          </h1>
        </div>

        <nav className="mt-4 flex-1 space-y-1">
          <a href="/dashboard" className="flex items-center px-4 py-3 hover:bg-graybg">
            <i className="fas fa-tachometer-alt mr-3"></i> Dashboard
          </a>
          <a href="/" className="flex items-center px-4 py-3 hover:bg-graybg">
            <i className="fas fa-video mr-3"></i> Live Feeds
          </a>
          <a href="/geospatial" className="flex items-center px-4 py-3 hover:bg-graybg">
            <i className="fas fa-globe mr-3"></i> Geospatial Map
          </a>
          <a href="/incidents" className="flex items-center px-4 py-3 hover:bg-graybg">
            <i className="fas fa-exclamation-triangle mr-3"></i> Incidents
          </a>
          <a href="/threats" className="flex items-center px-4 py-3 bg-graybg border-l-2 border-sky-500">
            <i className="fas fa-bullseye mr-3"></i> Threat Detection
          </a>
          <a href="/ai-detection" className="flex items-center px-4 py-3 hover:bg-graybg">
            <i className="fas fa-brain mr-3"></i> AI Detection
          </a>
          <a href="/analytics" className="flex items-center px-4 py-3 hover:bg-graybg">
            <i className="fas fa-chart-line mr-3"></i> Analytics
          </a>
          <a href="/reports" className="flex items-center px-4 py-3 hover:bg-graybg">
            <i className="fas fa-file-alt mr-3"></i> Reports
          </a>
          <a href="/users" className="flex items-center px-4 py-3 hover:bg-graybg">
            <i className="fas fa-users mr-3"></i> User Management
          </a>
          <a href="/logs" className="flex items-center px-4 py-3 hover:bg-graybg">
            <i className="fas fa-terminal mr-3"></i> System Logs
          </a>
        </nav>

        <div className="p-4 border-t border-gray-800">
          <p className="text-sm text-gray-400">
            John Doe<br /><span className="text-xs">Admin</span>
          </p>
          <a href="#" className="text-xs text-red-500 mt-2 inline-block">
            <i className="fas fa-sign-out-alt"></i> Sign Out
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <div className="lg:ml-64 transition-all duration-300">
        {/* Header */}
        <header className="bg-card shadow-sm border-b border-gray-700">
          <div className="flex items-center justify-between h-16 px-4">
            <div className="flex items-center">
              <h2 className="font-semibold text-2xl">AI Threat Detection</h2>
            </div>

            <div className="flex items-center space-x-3">
              <button className="px-3 py-2 text-sm border border-gray-600 rounded-md hover:bg-graybg transition-colors">
                <i className="fas fa-brain mr-2"></i>AI Settings
              </button>
              <button className="px-3 py-2 text-sm border border-gray-600 rounded-md hover:bg-graybg transition-colors">
                <i className="fas fa-filter mr-2"></i>Advanced Filters
              </button>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <div className="p-6 space-y-6">
          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            <div className="bg-card p-6 rounded-lg border border-gray-800">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-blue-500 bg-opacity-10 rounded-lg">
                  <i className="fas fa-shield-alt text-blue-500 text-xl"></i>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-100">{totalThreats}</p>
                  <p className="text-sm text-gray-400">Total Threats</p>
                </div>
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border border-gray-800">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-green-500 bg-opacity-10 rounded-lg">
                  <i className="fas fa-check-circle text-green-500 text-xl"></i>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-100">{verifiedThreats}</p>
                  <p className="text-sm text-gray-400">Verified</p>
                </div>
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border border-gray-800">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-orange-500 bg-opacity-10 rounded-lg">
                  <i className="fas fa-times-circle text-orange-500 text-xl"></i>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-100">{pendingThreats}</p>
                  <p className="text-sm text-gray-400">Pending</p>
                </div>
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border border-gray-800">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-purple-500 bg-opacity-10 rounded-lg">
                  <i className="fas fa-brain text-purple-500 text-xl"></i>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-100">{highConfidence}</p>
                  <p className="text-sm text-gray-400">High Confidence</p>
                </div>
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border border-gray-800">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-red-500 bg-opacity-10 rounded-lg">
                  <i className="fas fa-chart-line text-red-500 text-xl"></i>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-100">{todayThreats}</p>
                  <p className="text-sm text-gray-400">Today</p>
                </div>
              </div>
            </div>
          </div>

          {/* Filters and Search */}
          <div className="bg-card p-4 rounded-lg border border-gray-800">
            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
              {/* Search */}
              <div className="flex-1 min-w-0">
                <div className="relative">
                  <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                  <input
                    type="text"
                    placeholder="Search threats by description or type..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-darkbg border border-gray-600 rounded-md text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Status Filter */}
              <div className="flex items-center space-x-2">
                <label className="text-sm font-medium whitespace-nowrap text-gray-300">Status:</label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-32 px-3 py-2 bg-darkbg border border-gray-600 rounded-md text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Status</option>
                  <option value="verified">Verified</option>
                  <option value="pending">Pending</option>
                </select>
              </div>

              {/* Type Filter */}
              <div className="flex items-center space-x-2">
                <label className="text-sm font-medium whitespace-nowrap text-gray-300">Type:</label>
                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="w-48 px-3 py-2 bg-darkbg border border-gray-600 rounded-md text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Types</option>
                  <option value="HUMAN_DETECTION">Human Detection</option>
                  <option value="VEHICLE_DETECTION">Vehicle Detection</option>
                  <option value="BOAT_DETECTION">Boat Detection</option>
                  <option value="WEAPON_DETECTION">Weapon Detection</option>
                  <option value="SUSPICIOUS_BEHAVIOR">Suspicious Behavior</option>
                  <option value="UNAUTHORIZED_ENTRY">Unauthorized Entry</option>
                  <option value="CROWD_FORMATION">Crowd Formation</option>
                  <option value="ABANDONED_OBJECT">Abandoned Object</option>
                  <option value="PIPELINE_DAMAGE">Pipeline Damage</option>
                  <option value="LEAK_DETECTION">Leak Detection</option>
                  <option value="EXCAVATION_ACTIVITY">Excavation Activity</option>
                </select>
              </div>
            </div>
          </div>

          {/* Threats List */}
          <div className="bg-card rounded-lg border border-gray-800">
            <div className="p-4 border-b border-gray-800">
              <h3 className="text-lg font-semibold flex items-center">
                <i className="fas fa-shield-alt text-blue-500 mr-2"></i>
                <span>Detected Threats ({filteredThreats.length})</span>
              </h3>
            </div>

            <div className="p-4">
              <div className="space-y-4">
                {filteredThreats.map((threat) => (
                  <div
                    key={threat.id}
                    className={`p-4 rounded-lg border ${getThreatColors(threat)} hover:shadow-md cursor-pointer transition-all duration-200`}
                  >
                    <div className="flex items-start justify-between space-x-4">
                      <div className="flex-1 space-y-3">
                        <div className="flex items-start justify-between">
                          <div className="space-y-2">
                            <div className="flex items-center space-x-3">
                              <h3 className="font-semibold text-gray-100">
                                {threat.type.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                              </h3>
                              <span className={`text-xs ${getTypeColor(threat.type)} text-white px-2 py-1 rounded`}>
                                {threat.type}
                              </span>
                              <span className={`text-xs ${threat.isVerified ? 'bg-green-500' : 'bg-orange-500'} text-white px-2 py-1 rounded`}>
                                {threat.isVerified ? 'Verified' : 'Pending'}
                              </span>
                              <div className={`text-sm font-mono ${getConfidenceColor(threat.confidence)}`}>
                                {(threat.confidence * 100).toFixed(1)}% confidence
                              </div>
                            </div>
                            <p className="text-sm text-gray-400">
                              {threat.description}
                            </p>
                          </div>
                          <button className="p-2 hover:bg-graybg rounded-md transition-colors">
                            <i className="fas fa-eye text-gray-400"></i>
                          </button>
                        </div>

                        <div className="flex items-center space-x-6 text-xs text-gray-500">
                          <div className="flex items-center space-x-1">
                            <i className="fas fa-clock"></i>
                            <span>{formatTimeAgo(threat.detectedAt)}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <i className="fas fa-map-marker-alt"></i>
                            <span>{threat.latitude.toFixed(4)}, {threat.longitude.toFixed(4)}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <i className={threat.videoFeedId.startsWith('THM') ? "fas fa-thermometer-half" : "fas fa-video"}></i>
                            <span>{threat.videoFeedId.startsWith('THM') ? 'Thermal Sensor' : 'Video Source'}: {threat.videoFeedId}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <i className="fas fa-brain"></i>
                            <span>AI Detection</span>
                          </div>
                        </div>

                        {!threat.isVerified && (
                          <div className="flex items-center space-x-2 pt-2">
                            <button className="px-3 py-1 text-sm border border-green-600 text-green-600 rounded hover:bg-green-600 hover:text-white transition-colors">
                              <i className="fas fa-check-circle mr-1"></i>Verify Threat
                            </button>
                            <button className="px-3 py-1 text-sm border border-red-600 text-red-600 rounded hover:bg-red-600 hover:text-white transition-colors">
                              <i className="fas fa-times-circle mr-1"></i>Dismiss
                            </button>
                            <button className="px-3 py-1 text-sm border border-gray-600 text-gray-300 rounded hover:bg-gray-600 hover:text-white transition-colors">
                              <i className="fas fa-exclamation-triangle mr-1"></i>Create Incident
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}