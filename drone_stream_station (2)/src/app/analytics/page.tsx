"use client"

import React, { useState, useEffect } from 'react'

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState('7d')

  useEffect(() => {
    // Initialize charts functionality can be added here
    console.log('Analytics page loaded')
  }, [])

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
          <a href="/ai-detection" className="flex items-center px-4 py-3 hover:bg-graybg">
            <i className="fas fa-brain mr-3"></i> AI Detection
          </a>
          <a href="/analytics" className="flex items-center px-4 py-3 bg-graybg border-l-2 border-sky-500">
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
              <h2 className="font-semibold text-2xl">Analytics Dashboard</h2>
            </div>

            <div className="flex items-center space-x-3">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-3 py-2 text-sm bg-darkbg border border-gray-600 rounded-md text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="24h">Last 24h</option>
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
              </select>
              <button className="px-3 py-2 text-sm border border-gray-600 rounded-md hover:bg-graybg transition-colors">
                <i className="fas fa-download mr-2"></i>Export
              </button>
              <button className="px-3 py-2 text-sm border border-gray-600 rounded-md hover:bg-graybg transition-colors">
                <i className="fas fa-sync-alt mr-2"></i>Refresh
              </button>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <div className="p-6 space-y-6">
          {/* Key Performance Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-card p-6 rounded-lg border border-gray-800">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-blue-500 bg-opacity-10 rounded-lg">
                  <i className="fas fa-clock text-blue-500 text-xl"></i>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-100">2.3 min</p>
                  <p className="text-sm text-gray-400">Avg Response Time</p>
                  <div className="flex items-center mt-1">
                    <i className="fas fa-arrow-down text-green-400 text-xs mr-1"></i>
                    <span className="text-xs text-green-400">12% improvement</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border border-gray-800">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-green-500 bg-opacity-10 rounded-lg">
                  <i className="fas fa-bullseye text-green-500 text-xl"></i>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-100">94.2%</p>
                  <p className="text-sm text-gray-400">Detection Accuracy</p>
                  <div className="flex items-center mt-1">
                    <i className="fas fa-arrow-up text-green-400 text-xs mr-1"></i>
                    <span className="text-xs text-green-400">3% increase</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border border-gray-800">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-yellow-500 bg-opacity-10 rounded-lg">
                  <i className="fas fa-exclamation-triangle text-yellow-500 text-xl"></i>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-100">5.8%</p>
                  <p className="text-sm text-gray-400">False Positive Rate</p>
                  <div className="flex items-center mt-1">
                    <i className="fas fa-arrow-down text-green-400 text-xs mr-1"></i>
                    <span className="text-xs text-green-400">8% reduction</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border border-gray-800">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-purple-500 bg-opacity-10 rounded-lg">
                  <i className="fas fa-wifi text-purple-500 text-xl"></i>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-100">99.1%</p>
                  <p className="text-sm text-gray-400">System Uptime</p>
                  <div className="flex items-center mt-1">
                    <i className="fas fa-arrow-up text-green-400 text-xs mr-1"></i>
                    <span className="text-xs text-green-400">1% increase</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Incident Trends Chart */}
            <div className="bg-card rounded-lg border border-gray-800">
              <div className="p-4 border-b border-gray-800">
                <h3 className="text-lg font-semibold flex items-center">
                  <i className="fas fa-chart-line text-blue-500 mr-2"></i>
                  <span>Incident & Threat Trends</span>
                </h3>
              </div>
              <div className="p-4">
                <div className="h-64 bg-graybg rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <i className="fas fa-chart-line text-4xl text-gray-600 mb-4"></i>
                    <p className="text-gray-400">Incident Trends Chart</p>
                    <p className="text-sm text-gray-500 mt-2">Interactive chart showing incident and threat trends</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Threat Distribution Chart */}
            <div className="bg-card rounded-lg border border-gray-800">
              <div className="p-4 border-b border-gray-800">
                <h3 className="text-lg font-semibold flex items-center">
                  <i className="fas fa-chart-pie text-purple-500 mr-2"></i>
                  <span>Threat Type Distribution</span>
                </h3>
              </div>
              <div className="p-4">
                <div className="h-64 bg-graybg rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <i className="fas fa-chart-pie text-4xl text-gray-600 mb-4"></i>
                    <p className="text-gray-400">Threat Distribution Chart</p>
                    <p className="text-sm text-gray-500 mt-2">Pie chart showing threat type distribution</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Regional Activity Chart */}
            <div className="bg-card rounded-lg border border-gray-800">
              <div className="p-4 border-b border-gray-800">
                <h3 className="text-lg font-semibold flex items-center">
                  <i className="fas fa-map-marked-alt text-green-500 mr-2"></i>
                  <span>Regional Activity</span>
                </h3>
              </div>
              <div className="p-4">
                <div className="h-64 bg-graybg rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <i className="fas fa-chart-bar text-4xl text-gray-600 mb-4"></i>
                    <p className="text-gray-400">Regional Activity Chart</p>
                    <p className="text-sm text-gray-500 mt-2">Bar chart showing activity by region</p>
                  </div>
                </div>
              </div>
            </div>

            {/* System Performance */}
            <div className="bg-card rounded-lg border border-gray-800">
              <div className="p-4 border-b border-gray-800">
                <h3 className="text-lg font-semibold flex items-center">
                  <i className="fas fa-server text-orange-500 mr-2"></i>
                  <span>System Performance</span>
                </h3>
              </div>
              <div className="p-6">
                <div className="space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-400">AI Detection Rate</span>
                      <span className="text-sm font-medium">94.2%</span>
                    </div>
                    <div className="w-full bg-graybg rounded-full h-2">
                      <div
                        className="bg-green-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: '94.2%' }}
                      ></div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-400">Network Uptime</span>
                      <span className="text-sm font-medium">99.1%</span>
                    </div>
                    <div className="w-full bg-graybg rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: '99.1%' }}
                      ></div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-400">Feed Availability</span>
                      <span className="text-sm font-medium">91.7%</span>
                    </div>
                    <div className="w-full bg-graybg rounded-full h-2">
                      <div
                        className="bg-yellow-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: '91.7%' }}
                      ></div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-400">Response Efficiency</span>
                      <span className="text-sm font-medium">87.3%</span>
                    </div>
                    <div className="w-full bg-graybg rounded-full h-2">
                      <div
                        className="bg-purple-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: '87.3%' }}
                      ></div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-800">
                    <div className="text-center space-y-2">
                      <p className="text-sm font-medium text-gray-100">
                        Overall System Health
                      </p>
                      <div className="flex items-center justify-center space-x-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-sm text-green-400 font-medium">Optimal</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Statistics */}
          <div className="bg-card rounded-lg border border-gray-800">
            <div className="p-4 border-b border-gray-800">
              <h3 className="text-lg font-semibold flex items-center">
                <i className="fas fa-chart-bar text-blue-500 mr-2"></i>
                <span>Operational Summary</span>
              </h3>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-100 text-lg">
                    Incident Statistics
                  </h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-graybg rounded-lg">
                      <span className="text-sm text-gray-400">Total Incidents (7 days)</span>
                      <span className="font-bold text-lg">108</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-graybg rounded-lg">
                      <span className="text-sm text-gray-400">Average per day</span>
                      <span className="font-bold text-lg">15.4</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-graybg rounded-lg">
                      <span className="text-sm text-gray-400">Resolution rate</span>
                      <span className="font-bold text-lg text-green-400">88.9%</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-graybg rounded-lg">
                      <span className="text-sm text-gray-400">Critical incidents</span>
                      <span className="font-bold text-lg text-red-400">12</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-100 text-lg">
                    Threat Detection
                  </h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-graybg rounded-lg">
                      <span className="text-sm text-gray-400">Total Threats Detected</span>
                      <span className="font-bold text-lg">96</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-graybg rounded-lg">
                      <span className="text-sm text-gray-400">Verified Threats</span>
                      <span className="font-bold text-lg text-green-400">74</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-graybg rounded-lg">
                      <span className="text-sm text-gray-400">False Positives</span>
                      <span className="font-bold text-lg text-yellow-400">22</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-graybg rounded-lg">
                      <span className="text-sm text-gray-400">High Confidence (&gt;90%)</span>
                      <span className="font-bold text-lg text-blue-400">58</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-100 text-lg">
                    Coverage Metrics
                  </h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-graybg rounded-lg">
                      <span className="text-sm text-gray-400">Active Surveillance Areas</span>
                      <span className="font-bold text-lg">36</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-graybg rounded-lg">
                      <span className="text-sm text-gray-400">Online Video Feeds</span>
                      <span className="font-bold text-lg">5/6</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-graybg rounded-lg">
                      <span className="text-sm text-gray-400">Coverage Area</span>
                      <span className="font-bold text-lg">923,768 km²</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-graybg rounded-lg">
                      <span className="text-sm text-gray-400">Active Sensors</span>
                      <span className="font-bold text-lg text-green-400">142/150</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Performance Alerts */}
          <div className="bg-card rounded-lg border border-gray-800">
            <div className="p-4 border-b border-gray-800">
              <h3 className="text-lg font-semibold flex items-center">
                <i className="fas fa-bell text-yellow-500 mr-2"></i>
                <span>Recent Performance Alerts</span>
              </h3>
            </div>
            <div className="p-4">
              <div className="space-y-3">
                <div className="flex items-center space-x-4 p-3 bg-yellow-500 bg-opacity-5 border border-yellow-500 border-opacity-20 rounded-lg">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">
                      Network latency spike detected
                    </p>
                    <p className="text-xs text-gray-400">
                      Camera feed Alpha-1 experiencing 200ms delay • 15 min ago
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-3 bg-red-500 bg-opacity-5 border border-red-500 border-opacity-20 rounded-lg">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">AI model confidence drop</p>
                    <p className="text-xs text-gray-400">
                      Vehicle detection model showing 78% accuracy • 1h ago
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-3 bg-green-500 bg-opacity-5 border border-green-500 border-opacity-20 rounded-lg">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">
                      System optimization completed
                    </p>
                    <p className="text-xs text-gray-400">
                      Response time improved by 15% after maintenance • 2h ago
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}