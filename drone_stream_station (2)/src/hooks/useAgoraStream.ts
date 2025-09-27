"use client"

import { useState, useEffect, useCallback } from 'react'
import { DroneData } from '@/types'

// This would be the actual Agora integration
// For now, we'll create a mock implementation
export function useAgoraStream() {
  const [activeStreams, setActiveStreams] = useState<Map<string, any>>(new Map())
  const [isInitialized, setIsInitialized] = useState(false)

  const initializeAgora = useCallback(async () => {
    try {
      // Mock initialization
      setIsInitialized(true)
      console.log('Agora SDK initialized (mock)')
    } catch (error) {
      console.error('Failed to initialize Agora SDK:', error)
    }
  }, [])

  const joinChannel = useCallback(async (drone: DroneData) => {
    try {
      if (!drone.hasAgoraStream || drone.status !== 'online') {
        return false
      }

      // Mock stream joining
      console.log(`Joining channel for ${drone.name}: ${drone.agoraChannel}`)
      
      // Simulate successful connection after delay
      setTimeout(() => {
        setActiveStreams(prev => new Map(prev.set(drone.sn.toString(), {
          drone,
          connected: true,
          timestamp: Date.now()
        })))
      }, 1000)

      return true
    } catch (error) {
      console.error(`Failed to join channel for ${drone.name}:`, error)
      return false
    }
  }, [])

  const leaveChannel = useCallback((droneId: string) => {
    setActiveStreams(prev => {
      const newMap = new Map(prev)
      newMap.delete(droneId)
      return newMap
    })
    console.log(`Left channel for drone: ${droneId}`)
  }, [])

  const updateVideoDisplay = useCallback((droneId: string, videoElement: HTMLElement) => {
    // Mock video display update
    console.log(`Updating video display for drone: ${droneId}`)
  }, [])

  useEffect(() => {
    initializeAgora()
    return () => {
      // Cleanup on unmount
      activeStreams.forEach((_, droneId) => {
        leaveChannel(droneId)
      })
    }
  }, [initializeAgora, leaveChannel, activeStreams])

  return {
    activeStreams,
    isInitialized,
    joinChannel,
    leaveChannel,
    updateVideoDisplay
  }
}