"use client"

import React from 'react'
import { Card, CardContent } from './card'
import { Button } from './button'
import { cn, getBatteryColor, formatCoordinates } from '@/lib/utils'
import { DroneData } from '@/types'

interface StreamCardProps {
  drone: DroneData
  onStreamClick: (drone: DroneData) => void
  className?: string
}

export function StreamCard({ drone, onStreamClick, className }: StreamCardProps) {
  const isOnline = drone.status === 'online'
  const statusColor = isOnline ? 'green' : 'red'
  const statusText = isOnline ? 'LIVE' : 'OFFLINE'
  const batteryColor = getBatteryColor(drone.battery)

  const handleClick = () => {
    onStreamClick(drone)
  }

  let videoContent
  if (isOnline && drone.hasAgoraStream) {
    videoContent = (
      <div className="text-center">
        <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-green-500 bg-opacity-20 flex items-center justify-center">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
        </div>
        <p className="text-green-400 font-medium">Connecting...</p>
        <p className="text-muted-foreground text-sm mt-1">Establishing stream</p>
      </div>
    )
  } else {
    videoContent = (
      <div className="text-center">
        <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-red-500 bg-opacity-20 flex items-center justify-center">
          <div className="status-dot status-offline"></div>
        </div>
        <p className="text-muted-foreground font-medium">Stream Offline</p>
        <p className="text-muted-foreground text-sm mt-1">Connection unavailable</p>
      </div>
    )
  }

  return (
    <Card 
      className={cn("stream-card cursor-pointer overflow-hidden transition-all hover:shadow-lg", className)}
      onClick={handleClick}
      data-drone-id={drone.sn}
    >
      <div className="relative">
        {/* Video Container */}
        <div className="bg-black aspect-video flex items-center justify-center">
          {videoContent}
        </div>

        {/* Status Chip */}
        <div className="absolute top-3 left-3">
          <span className={cn(
            "px-2 py-1 rounded text-xs font-medium text-white",
            statusColor === 'green' ? "bg-green-500" : "bg-red-500"
          )}>
            {statusText}
          </span>
        </div>

        {/* Drone Name Label */}
        <div className="absolute top-3 right-3">
          <span className="bg-black bg-opacity-70 text-white px-2 py-1 rounded text-xs font-medium">
            {drone.name}
          </span>
        </div>
      </div>

      {/* Info Section */}
      <CardContent className="p-4 bg-darkbg">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-lg text-foreground">{drone.name}</h3>
          <span className="text-xs text-muted-foreground">
            {drone.direction}
          </span>
        </div>
        
        <div className="space-y-2">
          {/* Location */}
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Location:</span>
            <span className="font-mono text-xs">
              {formatCoordinates(drone.latitude, drone.longitude)}
            </span>
          </div>

          {/* Battery */}
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Battery:</span>
            <div className="flex items-center">
              <div className="battery-indicator">
                <div className="battery-bar">
                  <div 
                    className={cn("battery-fill", batteryColor)} 
                    style={{width: `${drone.battery}%`}}
                  ></div>
                </div>
                <span className="text-xs font-medium">{drone.battery}%</span>
              </div>
            </div>
          </div>

          {/* Feed Type */}
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Type:</span>
            <span className="text-xs font-medium">{drone.feedType}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}