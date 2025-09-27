"use client"

import React from 'react'

export default function DashboardPage() {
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
          <a href="/dashboard" className="flex items-center px-4 py-3 bg-graybg border-l-2 border-sky-500">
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
        <header className="h-16 bg-card border-b border-gray-800 px-6 flex items-center justify-between">
          {/* Left Section - Search */}
          <div className="flex items-center space-x-4 flex-1">
            <div className="relative max-w-md">
              <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm"></i>
              <input
                type="text"
                placeholder="Search incidents, assets, locations..."
                className="pl-10 pr-4 py-2 bg-darkbg border border-gray-700 rounded-lg text-sm text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full"
              />
            </div>
          </div>

          {/* Right Section - Actions & User */}
          <div className="flex items-center space-x-3">
            {/* Quick Actions */}
            <button className="flex items-center px-3 py-2 text-sm bg-transparent border border-gray-600 rounded-lg hover:bg-gray-800 transition-colors">
              <i className="fas fa-file-alt text-gray-400 mr-2"></i>
              Generate Report
            </button>

            <button className="flex items-center px-3 py-2 text-sm bg-transparent border border-gray-600 rounded-lg hover:bg-gray-800 transition-colors">
              <i className="fas fa-download text-gray-400 mr-2"></i>
              Export Data
            </button>

            {/* Notifications */}
            <div className="relative">
              <button className="p-2 rounded-lg hover:bg-gray-800 transition-colors">
                <i className="fas fa-bell text-gray-400"></i>
                <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-600 text-white text-xs rounded-full flex items-center justify-center">3</span>
              </button>
            </div>

            {/* System Status */}
            <div className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-gray-800/50">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs font-medium text-gray-300">All Systems Operational</span>
            </div>

            {/* User Info */}
            <div className="flex items-center space-x-3 px-3 py-2 rounded-lg bg-gray-800/30">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-sm font-bold text-white">JD</span>
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-medium text-gray-300">John Doe</p>
                <p className="text-xs text-gray-500">Admin</p>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="p-6 space-y-6">
          {/* Page Header */}
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold text-gray-100">Operations Center</h1>
              <p className="text-gray-400">Real-time surveillance and intelligence dashboard</p>
            </div>

            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-1 px-3 py-1 bg-gray-800 rounded-lg border border-gray-700">
                <i className="fas fa-heartbeat text-green-400 text-sm"></i>
                <span className="text-sm text-gray-300">Health: 98%</span>
              </div>

              <button className="flex items-center px-3 py-2 text-sm bg-transparent border border-gray-600 rounded-lg hover:bg-gray-800 transition-colors">
                <i className="fas fa-cog text-gray-400 mr-2"></i>
                Performance
              </button>

              <button className="flex items-center px-3 py-2 text-sm bg-transparent border border-gray-600 rounded-lg hover:bg-gray-800 transition-colors">
                <i className="fas fa-bolt text-green-400 mr-2"></i>
                Auto: On
              </button>

              <button className="flex items-center px-3 py-2 text-sm bg-transparent border border-gray-600 rounded-lg hover:bg-gray-800 transition-colors">
                <i className="fas fa-sync-alt text-gray-400 mr-2"></i>
                Refresh
              </button>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Active Incidents */}
            <div className="metric-card bg-card p-6 rounded-lg border border-gray-800 hover:border-red-500/30">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-red-500/10 rounded-lg">
                  <i className="fas fa-exclamation-triangle text-red-500 text-xl"></i>
                </div>
                <div className="flex-1">
                  <p className="text-2xl font-bold text-gray-100">7</p>
                  <p className="text-sm text-gray-400">Active Incidents</p>
                  <div className="flex items-center mt-1">
                    <i className="fas fa-arrow-up text-red-400 text-xs mr-1"></i>
                    <span className="text-xs text-red-400">+2 from yesterday</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Threats Today */}
            <div className="metric-card bg-card p-6 rounded-lg border border-gray-800 hover:border-yellow-500/30">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-yellow-500/10 rounded-lg">
                  <i className="fas fa-shield-alt text-yellow-500 text-xl"></i>
                </div>
                <div className="flex-1">
                  <p className="text-2xl font-bold text-gray-100">23</p>
                  <p className="text-sm text-gray-400">Threats Detected Today</p>
                  <div className="flex items-center mt-1">
                    <i className="fas fa-arrow-up text-yellow-400 text-xs mr-1"></i>
                    <span className="text-xs text-yellow-400">+5 from yesterday</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Assets Online */}
            <div className="metric-card bg-card p-6 rounded-lg border border-gray-800 hover:border-green-500/30">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-green-500/10 rounded-lg">
                  <i className="fas fa-broadcast-tower text-green-500 text-xl"></i>
                </div>
                <div className="flex-1">
                  <p className="text-2xl font-bold text-gray-100">142</p>
                  <p className="text-sm text-gray-400">Assets Online</p>
                  <div className="flex items-center mt-1">
                    <i className="fas fa-arrow-up text-green-400 text-xs mr-1"></i>
                    <span className="text-xs text-green-400">+1 from yesterday</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Response Time */}
            <div className="metric-card bg-card p-6 rounded-lg border border-gray-800 hover:border-blue-500/30">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-blue-500/10 rounded-lg">
                  <i className="fas fa-clock text-blue-500 text-xl"></i>
                </div>
                <div className="flex-1">
                  <p className="text-2xl font-bold text-gray-100">2.4s</p>
                  <p className="text-sm text-gray-400">Avg Response Time</p>
                  <div className="flex items-center mt-1">
                    <i className="fas fa-arrow-down text-green-400 text-xs mr-1"></i>
                    <span className="text-xs text-green-400">-0.5s from yesterday</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Secondary Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-card p-6 rounded-lg border border-gray-800">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-purple-500/10 rounded-lg">
                  <i className="fas fa-chart-line text-purple-500 text-xl"></i>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-100">95%</p>
                  <p className="text-sm text-gray-400">Operational Efficiency</p>
                </div>
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border border-gray-800">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-orange-500/10 rounded-lg">
                  <i className="fas fa-exclamation-triangle text-orange-500 text-xl"></i>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-100">2</p>
                  <p className="text-sm text-gray-400">Critical Incidents</p>
                </div>
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border border-gray-800">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-green-500/10 rounded-lg">
                  <i className="fas fa-heartbeat text-green-500 text-xl"></i>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-100">156</p>
                  <p className="text-sm text-gray-400">Total Assets</p>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Live Video Feeds - Takes 2 columns */}
            <div className="lg:col-span-2 space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-gray-100 flex items-center space-x-2">
                    <i className="fas fa-video text-blue-500"></i>
                    <span>Live Surveillance Feeds</span>
                  </h2>
                  <div className="flex items-center space-x-2 text-sm text-gray-400">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span>12 / 16 Online</span>
                  </div>
                </div>

                {/* Video Feed Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Feed 1 */}
                  <div className="bg-card rounded-lg border border-gray-800 overflow-hidden">
                    <div className="h-48 flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
                      <div className="text-center">
                        <i className="fas fa-video text-gray-600 text-3xl mb-2"></i>
                        <p className="text-sm text-gray-500">Drone Feed Alpha-1</p>
                        <div className="flex items-center justify-center mt-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                          <span className="text-xs text-green-400">LIVE</span>
                        </div>
                      </div>
                    </div>
                    <div className="p-3 border-t border-gray-800">
                      <div className="flex items-center justify-between text-xs text-gray-400">
                        <span><i className="fas fa-map-marker-alt mr-1"></i>Lagos Central</span>
                        <span><i className="fas fa-signal mr-1"></i>Strong</span>
                      </div>
                    </div>
                  </div>

                  {/* Feed 2 */}
                  <div className="bg-card rounded-lg border border-gray-800 overflow-hidden">
                    <div className="h-48 flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
                      <div className="text-center">
                        <i className="fas fa-video text-gray-600 text-3xl mb-2"></i>
                        <p className="text-sm text-gray-500">CCTV Station-7</p>
                        <div className="flex items-center justify-center mt-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                          <span className="text-xs text-green-400">LIVE</span>
                        </div>
                      </div>
                    </div>
                    <div className="p-3 border-t border-gray-800">
                      <div className="flex items-center justify-between text-xs text-gray-400">
                        <span><i className="fas fa-map-marker-alt mr-1"></i>Airport Terminal</span>
                        <span><i className="fas fa-signal mr-1"></i>Good</span>
                      </div>
                    </div>
                  </div>

                  {/* Feed 3 */}
                  <div className="bg-card rounded-lg border border-gray-800 overflow-hidden">
                    <div className="h-48 flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
                      <div className="text-center">
                        <i className="fas fa-video text-gray-600 text-3xl mb-2"></i>
                        <p className="text-sm text-gray-500">Body Cam Unit-3</p>
                        <div className="flex items-center justify-center mt-2">
                          <div className="w-2 h-2 bg-red-500 rounded-full mr-2"></div>
                          <span className="text-xs text-red-400">OFFLINE</span>
                        </div>
                      </div>
                    </div>
                    <div className="p-3 border-t border-gray-800">
                      <div className="flex items-center justify-between text-xs text-gray-400">
                        <span><i className="fas fa-map-marker-alt mr-1"></i>Patrol Route B</span>
                        <span><i className="fas fa-signal mr-1"></i>Weak</span>
                      </div>
                    </div>
                  </div>

                  {/* Feed 4 */}
                  <div className="bg-card rounded-lg border border-gray-800 overflow-hidden">
                    <div className="h-48 flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
                      <div className="text-center">
                        <i className="fas fa-video text-gray-600 text-3xl mb-2"></i>
                        <p className="text-sm text-gray-500">Drone Feed Beta-2</p>
                        <div className="flex items-center justify-center mt-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                          <span className="text-xs text-green-400">LIVE</span>
                        </div>
                      </div>
                    </div>
                    <div className="p-3 border-t border-gray-800">
                      <div className="flex items-center justify-between text-xs text-gray-400">
                        <span><i className="fas fa-map-marker-alt mr-1"></i>Port Complex</span>
                        <span><i className="fas fa-signal mr-1"></i>Excellent</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Incidents & Status - Takes 1 column */}
            <div className="space-y-6">
              {/* Recent Incidents */}
              <div className="bg-card p-5 rounded-lg border border-gray-800">
                <h3 className="font-bold mb-4 flex items-center">
                  <i className="fas fa-exclamation-circle text-red-400 mr-2"></i>
                  Recent Incidents
                </h3>

                <div className="space-y-3">
                  <div className="p-3 bg-darkbg border-l-4 border-red-500 rounded">
                    <div className="flex justify-between items-center mb-1">
                      <h4 className="font-semibold text-sm text-gray-200">Unauthorized Entry</h4>
                      <span className="bg-red-600 text-xs px-2 py-1 rounded font-bold">ACTIVE</span>
                    </div>
                    <p className="text-gray-400 text-xs mb-2">Perimeter breach detected at Gate 7</p>
                    <div className="text-gray-500 text-xs flex items-center gap-3">
                      <span><i className="fas fa-clock mr-1"></i>5m ago</span>
                      <span><i className="fas fa-map-marker-alt mr-1"></i>Sector 7</span>
                    </div>
                  </div>

                  <div className="p-3 bg-darkbg border-l-4 border-yellow-500 rounded">
                    <div className="flex justify-between items-center mb-1">
                      <h4 className="font-semibold text-sm text-gray-200">Suspicious Activity</h4>
                      <span className="bg-yellow-500 text-xs px-2 py-1 rounded font-bold">INVESTIGATING</span>
                    </div>
                    <p className="text-gray-400 text-xs mb-2">Unusual movement patterns detected</p>
                    <div className="text-gray-500 text-xs flex items-center gap-3">
                      <span><i className="fas fa-clock mr-1"></i>12m ago</span>
                      <span><i className="fas fa-map-marker-alt mr-1"></i>Zone Alpha</span>
                    </div>
                  </div>

                  <div className="p-3 bg-darkbg border-l-4 border-green-500 rounded">
                    <div className="flex justify-between items-center mb-1">
                      <h4 className="font-semibold text-sm text-gray-200">Equipment Malfunction</h4>
                      <span className="bg-green-600 text-xs px-2 py-1 rounded font-bold">RESOLVED</span>
                    </div>
                    <p className="text-gray-400 text-xs mb-2">Camera 15 connectivity restored</p>
                    <div className="text-gray-500 text-xs flex items-center gap-3">
                      <span><i className="fas fa-clock mr-1"></i>1h ago</span>
                      <span><i className="fas fa-map-marker-alt mr-1"></i>Building C</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Operational Status */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-100 flex items-center space-x-2">
                  <i className="fas fa-chart-line text-blue-500"></i>
                  <span>Operational Status</span>
                </h3>

                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-card rounded-lg border border-gray-800">
                    <span className="text-sm text-gray-400">System Health</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-sm font-medium text-green-400">98%</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-card rounded-lg border border-gray-800">
                    <span className="text-sm text-gray-400">AI Detection</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-sm font-medium text-green-400">Active</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-card rounded-lg border border-gray-800">
                    <span className="text-sm text-gray-400">Network Status</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-sm font-medium text-green-400">Connected</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-card rounded-lg border border-gray-800">
                    <span className="text-sm text-gray-400">Database</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-sm font-medium text-green-400">Operational</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-card rounded-lg border border-gray-800">
                    <span className="text-sm text-gray-400">Response Time</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-sm font-medium text-green-400">2.4s</span>
                    </div>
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