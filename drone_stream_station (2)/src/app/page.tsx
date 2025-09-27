"use client"

import React, { useState, useCallback } from 'react'
import { feedData } from '@/lib/data'
import { DroneData } from '@/types'

export default function LiveFeedsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFeedType, setSelectedFeedType] = useState('ALL')
  const [filteredData, setFilteredData] = useState<DroneData[]>(feedData)

  const filterData = useCallback((search: string, feedType: string) => {
    let filtered = feedData

    if (feedType !== 'ALL') {
      filtered = filtered.filter(drone => 
        drone.feedType.toUpperCase() === feedType.toUpperCase()
      )
    }

    if (search && search.trim() !== '') {
      const searchLower = search.toLowerCase().trim()
      filtered = filtered.filter(drone =>
        drone.name.toLowerCase().includes(searchLower) ||
        drone.sn.toString().toLowerCase().includes(searchLower) ||
        drone.status.toLowerCase().includes(searchLower) ||
        drone.direction.toLowerCase().includes(searchLower) ||
        drone.feedType.toLowerCase().includes(searchLower)
      )
    }

    setFilteredData(filtered)
  }, [])

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setSearchTerm(value)
    filterData(value, selectedFeedType)
  }

  const handleFeedTypeChange = (feedType: string) => {
    setSelectedFeedType(feedType)
    filterData(searchTerm, feedType)
  }

  const activeStreams = filteredData.filter(d => d.status === 'online').length
  const totalStreams = filteredData.length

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
          <a href="/dashboard" className="flex items-center px-4 py-3 hover:bg-cardAlt">
            <i className="fas fa-tachometer-alt mr-3"></i> Dashboard
          </a>
          <a href="/" className="flex items-center px-4 py-3 bg-graybg border-l-2 border-sky-500">
            <i className="fas fa-video mr-3"></i> Live Feeds
          </a>
          <a href="/geospatial" className="flex items-center px-4 py-3 hover:bg-cardAlt">
            <i className="fas fa-globe mr-3"></i> Geospatial Map
          </a>
          <a href="/incidents" className="flex items-center px-4 py-3 hover:bg-cardAlt">
            <i className="fas fa-exclamation-triangle mr-3"></i> Incidents
          </a>
          <a href="/threats" className="flex items-center px-4 py-3 hover:bg-cardAlt">
            <i className="fas fa-bullseye mr-3"></i> Threat Detection
          </a>
          <a href="/ai-detection" className="flex items-center px-4 py-3 hover:bg-graybg">
            <i className="fas fa-brain mr-3"></i> AI Detection
          </a>
          <a href="/analytics" className="flex items-center px-4 py-3 hover:bg-cardAlt">
            <i className="fas fa-chart-line mr-3"></i> Analytics
          </a>
          <a href="/reports" className="flex items-center px-4 py-3 hover:bg-cardAlt">
            <i className="fas fa-file-alt mr-3"></i> Reports
          </a>
          <a href="/users" className="flex items-center px-4 py-3 hover:bg-cardAlt">
            <i className="fas fa-users mr-3"></i> User Management
          </a>
          <a href="/logs" className="flex items-center px-4 py-3 hover:bg-cardAlt">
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
              <h2 className="font-semibold">Live Feeds</h2>
            </div>

            <div className="w-full max-w-7xl">
              <div className="flex flex-col md:flex-row md:items-center md:space-x-4 space-y-4 md:space-y-0">
                {/* Search Input Section */}
                <div className="flex-1 flex items-center p-3 space-x-2 bg-darkbg rounded-lg focus-within:ring-2 focus-within:ring-blue-500">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-gray-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                  <input
                    type="text"
                    placeholder="Search feeds..."
                    value={searchTerm}
                    onChange={handleSearchChange}
                    className="flex-1 text-sm text-gray-300 placeholder-gray-500 bg-transparent outline-none border-none"
                  />
                </div>

                {/* Feed Type Dropdown */}
                <div className="relative w-full md:w-48 group">
                  <div className="flex items-center justify-between p-3 bg-darkbg rounded-lg text-sm text-gray-300 cursor-pointer hover:bg-black transition">
                    <span>Feed Type - {selectedFeedType}</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-gray-400 transform group-hover:rotate-180 transition-transform"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div className="absolute mt-0.2 w-full md:w-48 bg-card border border-gray-700 rounded-lg shadow-xl z-10 hidden group-hover:block transition-opacity duration-300 ease-in-out opacity-0 group-hover:opacity-100">
                    <a href="#" onClick={() => handleFeedTypeChange('ALL')} className="block p-3 text-sm text-gray-300 hover:bg-black rounded-lg transition">ALL</a>
                    <a href="#" onClick={() => handleFeedTypeChange('DRONE')} className="block p-3 text-sm text-gray-300 hover:bg-black rounded-lg transition">DRONE</a>
                    <a href="#" onClick={() => handleFeedTypeChange('CCTV')} className="block p-3 text-sm text-gray-300 hover:bg-black rounded-lg transition">CCTV</a>
                    <a href="#" onClick={() => handleFeedTypeChange('BODY CAM')} className="block p-3 text-sm text-gray-300 hover:bg-black rounded-lg transition">BODY CAM</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-400">{activeStreams} / {totalStreams} Streams</span>
            </div>
          </div>
        </header>

        {/* Main Content Area with Right Sidebar */}
        <br /><br />
        <div className="flex">
          {/* Stream Grid */}
          <main className="flex-1 p-6 pr-0">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 max-w-7xl mx-auto">
              {filteredData.length > 0 ? (
                filteredData.map((drone, index) => (
                  <div
                    key={drone.sn}
                    className="stream-card bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg border border-gray-200 dark:border-gray-700 cursor-pointer overflow-hidden"
                    data-drone-id={drone.sn}
                  >
                    <div className="relative">
                      <div className="bg-card aspect-video flex items-center justify-center">
                        {drone.status === 'online' && drone.hasAgoraStream ? (
                          <div className="text-center">
                            <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-green-500 bg-opacity-20 flex items-center justify-center">
                              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                            </div>
                            <p className="text-green-400 font-medium">Connecting...</p>
                            <p className="text-gray-400 text-sm mt-1 dark:text-gray-500">Establishing stream</p>
                          </div>
                        ) : (
                          <div className="text-center">
                            <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-red-500 bg-opacity-20 flex items-center justify-center">
                              <div className="status-dot status-offline"></div>
                            </div>
                            <p className="text-gray-400 dark:text-gray-500 font-medium">Stream Offline</p>
                            <p className="text-gray-500 dark:text-gray-600 text-sm mt-1">Connection unavailable</p>
                          </div>
                        )}
                      </div>

                      <div className="absolute top-3 left-3">
                        <span className={`px-2 py-1 rounded text-xs font-medium text-white ${
                          drone.status === 'online' ? 'bg-green-500' : 'bg-red-500'
                        }`}>
                          {drone.status === 'online' ? 'LIVE' : 'OFFLINE'}
                        </span>
                      </div>

                      <div className="absolute top-3 right-3">
                        <span className="bg-black bg-opacity-70 text-white px-2 py-1 rounded text-xs font-medium">
                          {drone.name}
                        </span>
                      </div>
                    </div>

                    <div className="p-4 bg-darkbg">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-lg">{drone.name}</h3>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {drone.direction}
                        </span>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500 dark:text-gray-400">Location:</span>
                          <span className="font-mono text-xs">
                            {drone.latitude.toFixed(4)}, {drone.longitude.toFixed(4)}
                          </span>
                        </div>

                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500 dark:text-gray-400">Battery:</span>
                          <div className="flex items-center">
                            <div className="battery-indicator">
                              <div className="battery-bar">
                                <div className={`battery-fill ${drone.battery >= 70 ? 'battery-high' : drone.battery >= 30 ? 'battery-medium' : 'battery-low'}`} style={{width: `${drone.battery}%`}}></div>
                              </div>
                              <span className="text-xs font-medium">{drone.battery}%</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500 dark:text-gray-400">Drone Altitude:</span>
                          <span className="font-mono text-xs">0</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center py-12">
                  <p className="text-gray-500 dark:text-gray-400">No feeds match your search criteria.</p>
                </div>
              )}
            </div>
          </main>

          {/* Recent Incidents Sidebar */}
          <aside className="w-80 p-6 pl-0">
            <div className="bg-card p-5 shadow-md h-full overflow-y-auto scroll-thin">
              <h3 className="font-bold mb-4 flex items-center">
                <i className="fas fa-exclamation-circle text-red-400 mr-2"></i> Recent Incidents
              </h3>

              <div className="p-4 mb-3 bg-black border-l-4 border-red-500">
                <div className="flex justify-between items-center">
                  <h4 className="font-semibold text-sm">Crowd formation detected</h4>
                  <span className="bg-red-600 text-[10px] px-2 py-0.5 font-bold">OPEN</span>
                </div>
                <p className="text-gray-400 text-xs mt-1">
                  Large crowd gathering in market area. AI shows rapid growth.
                </p>
                <div className="text-gray-500 text-xs flex items-center mt-2 gap-2">
                  <i className="fas fa-clock"></i> 20d ago
                  <i className="fas fa-map-marker-alt"></i> Kurmi Market, Kano
                  <i className="fas fa-id-badge"></i> ID: ktxudzsv
                </div>
              </div>

              <div className="p-4 mb-3 bg-black border-l-4 border-green-500">
                <div className="flex justify-between items-center">
                  <h4 className="font-semibold text-sm">Vehicle convoy anomaly</h4>
                  <span className="bg-green-600 text-[10px] px-2 py-0.5 font-bold">RESOLVED</span>
                </div>
                <p className="text-gray-400 text-xs mt-1">
                  Detected unusual convoy on Lagos-Ibadan highway.
                </p>
                <div className="text-gray-500 text-xs flex items-center mt-2 gap-2">
                  <i className="fas fa-clock"></i> 20d ago
                  <i className="fas fa-road"></i> Lagos-Ibadan Expressway
                  <i className="fas fa-id-badge"></i> ID: zmdizjgn
                </div>
              </div>

              <div className="p-4 mb-3 bg-black border-l-4 border-yellow-400">
                <div className="flex justify-between items-center">
                  <h4 className="font-semibold text-sm">Pipeline corridor intrusion</h4>
                  <span className="bg-yellow-500 text-[10px] px-2 py-0.5 font-bold">IN PROGRESS</span>
                </div>
                <p className="text-gray-400 text-xs mt-1">
                  Individuals walking close to restricted pipeline perimeter.
                </p>
                <div className="text-gray-500 text-xs flex items-center mt-2 gap-2">
                  <i className="fas fa-clock"></i> 20d ago
                  <i className="fas fa-map-marker-alt"></i> Lagos-Kano Pipeline
                  <i className="fas fa-id-badge"></i> ID: alx0f0hb
                </div>
              </div>

              <div className="p-4 mb-3 bg-black border-l-4 border-blue-500">
                <div className="flex justify-between items-center">
                  <h4 className="font-semibold text-sm">Unauthorized drone activity</h4>
                  <span className="bg-blue-600 text-[10px] px-2 py-0.5 font-bold">MONITORING</span>
                </div>
                <p className="text-gray-400 text-xs mt-1">
                  Unregistered drone detected in restricted airspace.
                </p>
                <div className="text-gray-500 text-xs flex items-center mt-2 gap-2">
                  <i className="fas fa-clock"></i> 1h ago
                  <i className="fas fa-map-marker-alt"></i> Port Harcourt Airport
                  <i className="fas fa-id-badge"></i> ID: ph2024001
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}