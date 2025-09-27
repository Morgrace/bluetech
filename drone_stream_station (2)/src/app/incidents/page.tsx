"use client"

import React, { useState, useCallback } from 'react'
import { MainLayout } from '@/components/layout/main-layout'

interface Incident {
  id: string
  title: string
  description: string
  status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED' | 'ESCALATED'
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
  location: string
  latitude: number
  longitude: number
  createdAt: Date
  icon: string
}

const incidents: Incident[] = [
  {
    id: "ktxudzsv",
    title: "Crowd Formation Detected",
    description: "Large crowd gathering detected in market area with unusual activity patterns",
    status: "OPEN",
    severity: "HIGH",
    location: "Kurmi Market, Kano",
    latitude: 11.9956,
    longitude: 8.5264,
    createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
    icon: "fas fa-users",
  },
  {
    id: "zmdizjgn",
    title: "Vehicle Convoy Anomaly",
    description: "Unusual vehicle convoy detected along Lagos-Ibadan highway with irregular movement patterns",
    status: "IN_PROGRESS",
    severity: "MEDIUM",
    location: "Lagos-Ibadan Expressway",
    latitude: 6.5244,
    longitude: 3.3792,
    createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
    icon: "fas fa-car-side",
  },
  {
    id: "alt0f0hb",
    title: "Terminal Facility Alert",
    description: "False alarm triggered by maintenance team at Kano terminal facility",
    status: "RESOLVED",
    severity: "LOW",
    location: "Kano Distribution Hub",
    latitude: 12.0022,
    longitude: 8.5917,
    createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
    icon: "fas fa-industry",
  },
  {
    id: "sec9f2b1",
    title: "Security Breach Alert",
    description: "Unauthorized access detected at perimeter checkpoint with potential security implications",
    status: "ESCALATED",
    severity: "CRITICAL",
    location: "North Gate Checkpoint",
    latitude: 6.4455,
    longitude: 3.3958,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    icon: "fas fa-shield-alt",
  },
  {
    id: "pip47k2m",
    title: "Pipeline Infrastructure Alert",
    description: "Potential infrastructure damage detected along pipeline corridor via thermal sensors",
    status: "OPEN",
    severity: "HIGH",
    location: "Pipeline KM-47",
    latitude: 7.2389,
    longitude: 4.1201,
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
    icon: "fas fa-fire",
  },
]

export default function IncidentsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [severityFilter, setSeverityFilter] = useState('all')
  const [filteredIncidents, setFilteredIncidents] = useState<Incident[]>(incidents)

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

  const filterIncidents = useCallback(() => {
    const filtered = incidents.filter((incident) => {
      const matchesSearch = !searchTerm ||
        incident.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        incident.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        incident.location.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesStatus = statusFilter === 'all' || incident.status === statusFilter
      const matchesSeverity = severityFilter === 'all' || incident.severity === severityFilter

      return matchesSearch && matchesStatus && matchesSeverity
    })

    setFilteredIncidents(filtered)
  }, [searchTerm, statusFilter, severityFilter])

  React.useEffect(() => {
    filterIncidents()
  }, [filterIncidents])

  const getSeverityColors = (severity: string) => {
    const colors = {
      LOW: "border-blue-500 bg-blue-500",
      MEDIUM: "border-yellow-400 bg-yellow-400",
      HIGH: "border-orange-500 bg-orange-500",
      CRITICAL: "border-red-500 bg-red-500",
    }
    return colors[severity as keyof typeof colors] || "border-gray-500 bg-gray-500"
  }

  const getStatusColors = (status: string) => {
    const colors = {
      OPEN: "bg-red-500",
      IN_PROGRESS: "bg-yellow-500",
      RESOLVED: "bg-green-500",
      CLOSED: "bg-gray-500",
      ESCALATED: "bg-purple-500",
    }
    return colors[status as keyof typeof colors] || "bg-gray-500"
  }

  const totalIncidents = incidents.length
  const openIncidents = incidents.filter(i => i.status === 'OPEN').length
  const criticalIncidents = incidents.filter(i => i.severity === 'CRITICAL').length
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const todayIncidents = incidents.filter(i => {
    const incidentDate = new Date(i.createdAt)
    return incidentDate >= today
  }).length

  return (
    <div className="bg-darkbg text-gray-100 min-h-screen">
      <MainLayout title="" subtitle="">
        <div className="p-6 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-2xl">
              <i className="fas fa-exclamation-triangle text-sky-400 mr-2"></i>
              Incident Management
            </h2>
            <div className="flex items-center space-x-3">
              <button className="px-3 py-2 text-sm border border-gray-600 rounded-md hover:bg-graybg transition-colors">
                <i className="fas fa-download mr-2"></i>Export
              </button>
              <button className="px-3 py-2 text-sm border border-gray-600 rounded-md hover:bg-graybg transition-colors">
                <i className="fas fa-sync-alt mr-2"></i>Refresh
              </button>
              <button className="px-3 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                <i className="fas fa-plus mr-2"></i>New Incident
              </button>
            </div>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-card p-6 rounded-lg border border-gray-800">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-blue-500 bg-opacity-10 rounded-lg">
                  <i className="fas fa-database text-blue-500 text-xl"></i>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-100">{totalIncidents}</p>
                  <p className="text-sm text-gray-400">Total Incidents</p>
                </div>
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border border-gray-800">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-red-500 bg-opacity-10 rounded-lg">
                  <i className="fas fa-exclamation-circle text-red-500 text-xl"></i>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-100">{openIncidents}</p>
                  <p className="text-sm text-gray-400">Open Incidents</p>
                </div>
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border border-gray-800">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-orange-500 bg-opacity-10 rounded-lg">
                  <i className="fas fa-radiation text-orange-500 text-xl"></i>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-100">{criticalIncidents}</p>
                  <p className="text-sm text-gray-400">Critical Level</p>
                </div>
              </div>
            </div>

            <div className="bg-card p-6 rounded-lg border border-gray-800">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-green-500 bg-opacity-10 rounded-lg">
                  <i className="fas fa-chart-line text-green-500 text-xl"></i>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-100">{todayIncidents}</p>
                  <p className="text-sm text-gray-400">Today's Reports</p>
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
                    placeholder="Search incidents, locations, descriptions..."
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
                  className="w-36 px-3 py-2 bg-darkbg border border-gray-600 rounded-md text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Status</option>
                  <option value="OPEN">Open</option>
                  <option value="IN_PROGRESS">In Progress</option>
                  <option value="RESOLVED">Resolved</option>
                  <option value="CLOSED">Closed</option>
                  <option value="ESCALATED">Escalated</option>
                </select>
              </div>

              {/* Severity Filter */}
              <div className="flex items-center space-x-2">
                <label className="text-sm font-medium whitespace-nowrap text-gray-300">Severity:</label>
                <select
                  value={severityFilter}
                  onChange={(e) => setSeverityFilter(e.target.value)}
                  className="w-32 px-3 py-2 bg-darkbg border border-gray-600 rounded-md text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Levels</option>
                  <option value="LOW">Low</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="HIGH">High</option>
                  <option value="CRITICAL">Critical</option>
                </select>
              </div>
            </div>
          </div>

          {/* Incidents List */}
          <div className="bg-card rounded-lg border border-gray-800">
            <div className="p-4 border-b border-gray-800">
              <h3 className="text-lg font-semibold flex items-center">
                <i className="fas fa-exclamation-triangle text-blue-500 mr-2"></i>
                <span>Incidents ({filteredIncidents.length})</span>
              </h3>
            </div>

            <div className="p-4">
              <div className="space-y-4">
                {filteredIncidents.length === 0 ? (
                  <div className="text-center py-12">
                    <i className="fas fa-exclamation-triangle text-6xl text-gray-500 mb-4"></i>
                    <p className="text-gray-400 text-lg">No incidents found</p>
                    <p className="text-sm text-gray-500 mt-2">
                      Try adjusting your search criteria or filters
                    </p>
                  </div>
                ) : (
                  filteredIncidents.map((incident) => (
                    <div
                      key={incident.id}
                      className={`p-4 rounded-lg border ${getSeverityColors(incident.severity)} border-opacity-20 bg-opacity-5 hover:shadow-md cursor-pointer transition-all duration-200`}
                    >
                      <div className="flex items-start justify-between space-x-4">
                        <div className="flex-1 space-y-3">
                          <div className="flex items-start justify-between">
                            <div className="space-y-2">
                              <div className="flex items-center space-x-3">
                                <h3 className="font-semibold text-gray-100">
                                  <i className={`${incident.icon} mr-2`}></i>
                                  {incident.title}
                                </h3>
                                <span className={`text-xs ${getStatusColors(incident.status)} text-white px-2 py-1 rounded`}>
                                  {incident.status.replace('_', ' ')}
                                </span>
                                <span className={`text-xs ${getSeverityColors(incident.severity)} text-white px-2 py-1 rounded`}>
                                  {incident.severity}
                                </span>
                              </div>
                              <p className="text-sm text-gray-400">
                                {incident.description}
                              </p>
                            </div>
                            <button className="p-2 hover:bg-graybg rounded-md transition-colors">
                              <i className="fas fa-eye text-gray-400"></i>
                            </button>
                          </div>

                          <div className="flex items-center space-x-6 text-xs text-gray-500">
                            <div className="flex items-center space-x-1">
                              <i className="fas fa-clock"></i>
                              <span>{formatTimeAgo(incident.createdAt)}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <i className="fas fa-map-marker-alt"></i>
                              <span>{incident.location}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <i className="fas fa-id-badge"></i>
                              <span>ID: {incident.id}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <i className="fas fa-crosshairs"></i>
                              <span>{incident.latitude.toFixed(4)}, {incident.longitude.toFixed(4)}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </MainLayout>
    </div>
  )
}