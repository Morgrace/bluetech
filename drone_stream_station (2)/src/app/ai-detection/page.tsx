"use client"

import React, { useState, useCallback, useEffect } from 'react'

interface SurveillanceData {
  totalDetections: number
  spillageDetections: number
  illegalRefineries: number
  vandalismCases: number
  accuracy: number
  responseTime: number
}

export default function AIDetectionPage() {
  const [detectionActive, setDetectionActive] = useState(false)
  const [feedTypeFilter, setFeedTypeFilter] = useState('all')
  const [threatFilter, setThreatFilter] = useState('all')
  const [confidenceFilter, setConfidenceFilter] = useState('0.7')
  const [activeFeedCount, setActiveFeedCount] = useState(9)
  const [surveillanceData, setSurveillanceData] = useState<SurveillanceData>({
    totalDetections: 856,
    spillageDetections: 127,
    illegalRefineries: 43,
    vandalismCases: 89,
    accuracy: 91.2,
    responseTime: 3.2,
  })

  const handleDetectionToggle = () => {
    setDetectionActive(!detectionActive)
  }

  const applyFilters = useCallback(() => {
    let visibleCount = 9
    if (feedTypeFilter !== 'all') {
      visibleCount = feedTypeFilter === 'drone' ? 3 : feedTypeFilter === 'bodycam' ? 3 : 3
    }
    setActiveFeedCount(visibleCount)
  }, [feedTypeFilter])

  useEffect(() => {
    applyFilters()
  }, [applyFilters])

  useEffect(() => {
    if (detectionActive) {
      const interval = setInterval(() => {
        setSurveillanceData(prev => ({
          ...prev,
          totalDetections: prev.totalDetections + (Math.random() > 0.8 ? Math.floor(Math.random() * 2) : 0),
          spillageDetections: prev.spillageDetections + (Math.random() > 0.9 && Math.random() > 0.6 ? 1 : 0),
          illegalRefineries: prev.illegalRefineries + (Math.random() > 0.9 && Math.random() > 0.8 ? 1 : 0),
          vandalismCases: prev.vandalismCases + (Math.random() > 0.9 ? 1 : 0),
        }))
      }, 3000)

      return () => clearInterval(interval)
    }
  }, [detectionActive])

  const feedItems = [
    {
      id: 1,
      type: 'drone',
      name: 'Drone DRN-001',
      location: 'Niger Delta - Sector 7',
      status: 'ALERT',
      statusColor: 'bg-red-600',
      detection: 'Oil Spill Detected',
      detectionColor: 'text-red-400',
      confidence: 94,
      altitude: '120m',
      detectionBoxes: [
        { top: '40%', left: '20%', width: '50%', height: '30%', color: '#ef4444', label: 'Oil Spill (94%)' }
      ]
    },
    {
      id: 2,
      type: 'drone',
      name: 'Drone DRN-002',
      location: 'Bayelsa Creek Area',
      status: 'WARNING',
      statusColor: 'bg-orange-600',
      detection: 'Illegal Activity',
      detectionColor: 'text-orange-400',
      confidence: 88,
      altitude: '95m',
      detectionBoxes: [
        { top: '25%', left: '35%', width: '30%', height: '40%', color: '#f59e0b', label: 'Illegal Refinery (88%)' },
        { top: '15%', left: '70%', width: '20%', height: '25%', color: '#6b7280', label: 'Smoke (76%)' }
      ]
    },
    {
      id: 3,
      type: 'drone',
      name: 'Drone DRN-003',
      location: 'Trans Niger Pipeline KM47',
      status: 'CRITICAL',
      statusColor: 'bg-red-600',
      detection: 'Structural Damage',
      detectionColor: 'text-red-400',
      confidence: 92,
      altitude: '80m',
      detectionBoxes: [
        { top: '55%', left: '10%', width: '80%', height: '20%', color: '#ef4444', label: 'Pipeline Breach (92%)' }
      ]
    },
    {
      id: 4,
      type: 'bodycam',
      name: 'Officer CAM-P01',
      location: 'Pipeline Checkpoint Alpha',
      status: 'PATROL',
      statusColor: 'bg-green-600',
      detection: 'Normal Activity',
      detectionColor: 'text-green-400',
      confidence: 85,
      altitude: 'GPS: On',
      detectionBoxes: [
        { top: '30%', left: '40%', width: '20%', height: '35%', color: '#10b981', label: 'Person (85%)' },
        { top: '60%', left: '25%', width: '15%', height: '20%', color: '#8b5cf6', label: 'Equipment (72%)' }
      ]
    },
    {
      id: 5,
      type: 'bodycam',
      name: 'Officer CAM-P02',
      location: 'Suspected Vandalism Site',
      status: 'INVESTIGATING',
      statusColor: 'bg-yellow-600',
      detection: 'Under Investigation',
      detectionColor: 'text-yellow-400',
      confidence: 89,
      altitude: 'GPS: On',
      detectionBoxes: [
        { top: '25%', left: '20%', width: '60%', height: '50%', color: '#f59e0b', label: 'Suspicious Group (89%)' },
        { top: '70%', left: '40%', width: '25%', height: '15%', color: '#ef4444', label: 'Tools (78%)' }
      ]
    },
    {
      id: 6,
      type: 'bodycam',
      name: 'Response Team RT-01',
      location: 'Spill Response Operation',
      status: 'RESPONSE',
      statusColor: 'bg-red-600',
      detection: 'Active Response',
      detectionColor: 'text-red-400',
      confidence: 93,
      altitude: 'GPS: On',
      detectionBoxes: [
        { top: '40%', left: '30%', width: '40%', height: '35%', color: '#ef4444', label: 'Emergency Vehicle (93%)' }
      ]
    },
    {
      id: 7,
      type: 'cctv',
      name: 'CCTV CAM-F01',
      location: 'Pump Station 3 - Entrance',
      status: 'NORMAL',
      statusColor: 'bg-green-600',
      detection: 'Routine Operations',
      detectionColor: 'text-green-400',
      confidence: 89,
      altitude: 'Recording',
      detectionBoxes: [
        { top: '35%', left: '45%', width: '20%', height: '30%', color: '#10b981', label: 'Worker (91%)' },
        { top: '50%', left: '20%', width: '25%', height: '20%', color: '#3b82f6', label: 'Maintenance Vehicle (87%)' }
      ]
    },
    {
      id: 8,
      type: 'cctv',
      name: 'CCTV CAM-P03',
      location: 'Perimeter Fence - East Gate',
      status: 'BREACH',
      statusColor: 'bg-red-600',
      detection: 'Security Alert',
      detectionColor: 'text-red-400',
      confidence: 86,
      altitude: 'Recording',
      detectionBoxes: [
        { top: '25%', left: '60%', width: '18%', height: '40%', color: '#ef4444', label: 'Unauthorized Person (86%)' }
      ]
    },
    {
      id: 9,
      type: 'cctv',
      name: 'CCTV CAM-T02',
      location: 'Storage Tank Farm Area',
      status: 'CLEAR',
      statusColor: 'bg-green-600',
      detection: 'No Activity Detected',
      detectionColor: 'text-gray-400',
      confidence: 0,
      altitude: 'Recording',
      detectionBoxes: []
    }
  ]

  const recentDetections = [
    { type: 'Oil Spill Detected', source: 'DRN-001 • Niger Delta Sector 7 • 94% confidence', color: 'bg-red-500', time: 'Live', active: true },
    { type: 'Unauthorized Access', source: 'CAM-P03 • Perimeter East Gate • 86% confidence', color: 'bg-red-500', time: '30 sec ago', active: false },
    { type: 'Pipeline Breach', source: 'DRN-003 • Trans Niger Pipeline KM47 • 92% confidence', color: 'bg-red-500', time: '2 min ago', active: false },
    { type: 'Illegal Refinery Activity', source: 'DRN-002 • Bayelsa Creek Area • 88% confidence', color: 'bg-orange-500', time: '5 min ago', active: false },
    { type: 'Suspicious Group Activity', source: 'CAM-P02 • Vandalism Site Investigation • 89% confidence', color: 'bg-yellow-500', time: '8 min ago', active: false },
    { type: 'Normal Operations', source: 'CAM-F01 • Pump Station 3 • 91% confidence', color: 'bg-green-500', time: '10 min ago', active: false },
  ]

  const filteredFeeds = feedItems.filter(feed => {
    if (feedTypeFilter !== 'all' && feed.type !== feedTypeFilter) return false
    return true
  })

  const getFeedTypeBadgeColor = (type: string) => {
    switch (type) {
      case 'drone': return 'bg-blue-500'
      case 'bodycam': return 'bg-purple-500'
      case 'cctv': return 'bg-green-500'
      default: return 'bg-gray-500'
    }
  }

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
          <a href="/threats" className="flex items-center px-4 py-3 hover:bg-graybg">
            <i className="fas fa-bullseye mr-3"></i> Threat Detection
          </a>
          <a href="/ai-detection" className="flex items-center px-4 py-3 bg-graybg border-l-2 border-sky-500">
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
              <h2 className="font-semibold text-2xl">
                <i className="fas fa-brain text-purple-500 mr-2"></i>AI Pipeline Surveillance
              </h2>
            </div>

            <div className="flex items-center space-x-3">
              <button className="px-3 py-2 text-sm border border-gray-600 rounded-md hover:bg-graybg transition-colors">
                <i className="fas fa-cog mr-2"></i>Model Settings
              </button>
              <button className="px-3 py-2 text-sm border border-gray-600 rounded-md hover:bg-graybg transition-colors">
                <i className="fas fa-save mr-2"></i>Export Detections
              </button>
              <button
                onClick={handleDetectionToggle}
                className={`px-3 py-2 text-sm rounded-md transition-colors ${
                  detectionActive
                    ? 'bg-red-600 hover:bg-red-700'
                    : 'bg-green-600 hover:bg-green-700'
                }`}
              >
                <i className={`fas ${detectionActive ? 'fa-stop' : 'fa-play'} mr-2`}></i>
                {detectionActive ? 'Stop Detection' : 'Start Detection'}
              </button>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <div className="p-6 space-y-6">
          {/* AI Performance Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
            <div className="bg-card p-6 rounded-lg border border-gray-800">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-purple-500 bg-opacity-10 rounded-lg">
                  <i className="fas fa-brain text-purple-500 text-xl"></i>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-100">
                    {surveillanceData.totalDetections.toLocaleString()}
                  </p>
                  <p className="text-sm text-gray-400">Total Detections</p>
                </div>
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border border-gray-800">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-red-500 bg-opacity-10 rounded-lg">
                  <i className="fas fa-oil-well text-red-500 text-xl"></i>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-100">
                    {surveillanceData.spillageDetections}
                  </p>
                  <p className="text-sm text-gray-400">Oil Spillages</p>
                </div>
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border border-gray-800">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-orange-500 bg-opacity-10 rounded-lg">
                  <i className="fas fa-industry text-orange-500 text-xl"></i>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-100">
                    {surveillanceData.illegalRefineries}
                  </p>
                  <p className="text-sm text-gray-400">Illegal Refineries</p>
                </div>
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border border-gray-800">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-yellow-500 bg-opacity-10 rounded-lg">
                  <i className="fas fa-tools text-yellow-500 text-xl"></i>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-100">
                    {surveillanceData.vandalismCases}
                  </p>
                  <p className="text-sm text-gray-400">Pipeline Damage</p>
                </div>
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border border-gray-800">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-blue-500 bg-opacity-10 rounded-lg">
                  <i className="fas fa-percentage text-blue-500 text-xl"></i>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-100">
                    {surveillanceData.accuracy}%
                  </p>
                  <p className="text-sm text-gray-400">Detection Accuracy</p>
                </div>
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border border-gray-800">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-green-500 bg-opacity-10 rounded-lg">
                  <i className="fas fa-clock text-green-500 text-xl"></i>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-100">
                    {surveillanceData.responseTime}min
                  </p>
                  <p className="text-sm text-gray-400">Avg Response Time</p>
                </div>
              </div>
            </div>
          </div>

          {/* AI Model Status and Controls */}
          <div className="bg-card p-4 rounded-lg border border-gray-800">
            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
              {/* Model Status */}
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-gray-300">Pipeline AI Model Active</span>
                </div>
                <div className="text-sm text-gray-400">
                  <span>Custom CNN | Confidence: 0.7</span>
                </div>
              </div>

              {/* Detection Filters */}
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <label className="text-sm font-medium whitespace-nowrap text-gray-300">
                    Feed Type:
                  </label>
                  <select
                    value={feedTypeFilter}
                    onChange={(e) => setFeedTypeFilter(e.target.value)}
                    className="px-3 py-2 bg-darkbg border border-gray-600 rounded-md text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All Feeds</option>
                    <option value="drone">Drone Surveillance</option>
                    <option value="bodycam">Body Cameras</option>
                    <option value="cctv">CCTV Cameras</option>
                  </select>
                </div>

                <div className="flex items-center space-x-2">
                  <label className="text-sm font-medium whitespace-nowrap text-gray-300">
                    Threat Type:
                  </label>
                  <select
                    value={threatFilter}
                    onChange={(e) => setThreatFilter(e.target.value)}
                    className="px-3 py-2 bg-darkbg border border-gray-600 rounded-md text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All Threats</option>
                    <option value="oil_spill">Oil Spill</option>
                    <option value="illegal_refinery">Illegal Refinery</option>
                    <option value="pipeline_damage">Pipeline Damage</option>
                    <option value="unauthorized_access">Unauthorized Access</option>
                    <option value="excavation">Excavation Activity</option>
                  </select>
                </div>

                <div className="flex items-center space-x-2">
                  <label className="text-sm font-medium whitespace-nowrap text-gray-300">
                    Confidence:
                  </label>
                  <select
                    value={confidenceFilter}
                    onChange={(e) => setConfidenceFilter(e.target.value)}
                    className="px-3 py-2 bg-darkbg border border-gray-600 rounded-md text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="0.5">≥ 50%</option>
                    <option value="0.7">≥ 70%</option>
                    <option value="0.8">≥ 80%</option>
                    <option value="0.9">≥ 90%</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Live Feed Grid with AI Detection */}
          <div className="bg-card rounded-lg border border-gray-800">
            <div className="p-4 border-b border-gray-800">
              <h3 className="text-lg font-semibold flex items-center">
                <i className="fas fa-video text-blue-500 mr-2"></i>
                <span>Pipeline Surveillance Feeds</span>
                <span className="ml-4 text-sm text-gray-400">
                  ({activeFeedCount} active)
                </span>
              </h3>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
                {filteredFeeds.map((feed) => (
                  <div key={feed.id} className="bg-graybg rounded-lg overflow-hidden">
                    <div className="relative">
                      <div className="w-full h-48 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center relative">
                        <i className="fas fa-video text-gray-600 text-4xl"></i>
                        <div className={`absolute top-2 right-2 text-xs px-2 py-1 rounded font-bold text-white ${getFeedTypeBadgeColor(feed.type)}`}>
                          {feed.type.toUpperCase()}
                        </div>
                        
                        {/* Detection Boxes */}
                        {feed.detectionBoxes.map((box, index) => (
                          <div
                            key={index}
                            className={`absolute border-2 bg-opacity-10 rounded pointer-events-none ${detectionActive && box.label.includes('Oil Spill') ? 'animate-pulse' : ''}`}
                            style={{
                              top: box.top,
                              left: box.left,
                              width: box.width,
                              height: box.height,
                              borderColor: box.color,
                              backgroundColor: box.color + '1A'
                            }}
                          >
                            <div
                              className="absolute -top-6 left-0 text-white px-2 py-1 text-xs font-bold rounded whitespace-nowrap"
                              style={{ backgroundColor: box.color }}
                            >
                              {box.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="p-3">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-sm">{feed.name}</h4>
                        <span className={`text-xs text-white px-2 py-1 rounded ${feed.statusColor}`}>
                          {feed.status}
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 mb-2">{feed.location}</p>
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className={feed.detectionColor}>{feed.detection}</span>
                          <span className="text-blue-400">{feed.altitude}</span>
                        </div>
                        <div className="w-full h-1 bg-gray-600 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 transition-all duration-300"
                            style={{ width: `${feed.confidence}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Pipeline Detections Log */}
          <div className="bg-card rounded-lg border border-gray-800">
            <div className="p-4 border-b border-gray-800">
              <h3 className="text-lg font-semibold flex items-center">
                <i className="fas fa-list-alt text-green-500 mr-2"></i>
                <span>Recent Pipeline Detections</span>
              </h3>
            </div>

            <div className="p-4">
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {recentDetections.map((detection, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-graybg rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-2 h-2 ${detection.color} rounded-full ${detection.active ? 'animate-pulse' : ''}`}></div>
                      <div>
                        <p className={`text-sm font-medium ${
                          detection.color.includes('red') ? 'text-red-400' :
                          detection.color.includes('orange') ? 'text-orange-400' :
                          detection.color.includes('yellow') ? 'text-yellow-400' :
                          'text-green-400'
                        }`}>
                          {detection.type}
                        </p>
                        <p className="text-xs text-gray-400">{detection.source}</p>
                      </div>
                    </div>
                    <span className="text-xs text-gray-500">{detection.time}</span>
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