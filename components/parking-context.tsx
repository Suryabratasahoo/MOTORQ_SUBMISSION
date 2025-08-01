"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

export type VehicleType = "car" | "bike" | "ev" | "handicap"
export type SlotType = "regular" | "compact" | "ev" | "handicap" | "bike"
export type SlotStatus = "available" | "occupied" | "maintenance"
export type BillingType = "hourly" | "daypass"
export type SessionStatus = "active" | "completed"

export interface ParkingSlot {
  id: string
  slotNumber: string
  location: string
  type: SlotType
  status: SlotStatus
}

export interface ParkingSession {
  id: string
  vehicleId: string
  vehicleNumberPlate: string
  vehicleType: VehicleType
  slotId: string
  entryTime: string
  exitTime?: string
  status: SessionStatus
  billingType: BillingType
  billingAmount?: number
  duration?: number
}

interface ParkingContextType {
  slots: ParkingSlot[]
  sessions: ParkingSession[]
  addSession: (session: Omit<ParkingSession, "id" | "vehicleId">) => void
  completeSession: (sessionId: string) => void
  updateSlotStatus: (slotId: string, status: SlotStatus) => void
  getAvailableSlots: (vehicleType: VehicleType) => ParkingSlot[]
  getSlotStats: () => {
    total: number
    available: number
    occupied: number
    maintenance: number
    byType: Record<string, number>
  }
  getTotalRevenue: () => number
  getSessionsByDateRange: (startDate: string, endDate: string) => ParkingSession[]
}

const ParkingContext = createContext<ParkingContextType | undefined>(undefined)

// // Initial slot data
// const initialSlots: ParkingSlot[] = [
//   // Ground Floor - Regular Car Slots
//   ...Array.from({ length: 20 }, (_, i) => ({
//     id: `gf-car-${i + 1}`,
//     slotNumber: `GF-${String(i + 1).padStart(2, "0")}`,
//     location: `Ground Floor - ${String(i + 1).padStart(2, "0")}`,
//     type: "regular" as SlotType,
//     status: "available" as SlotStatus,
//   })),

//   // Ground Floor - Compact Car Slots
//   ...Array.from({ length: 10 }, (_, i) => ({
//     id: `gf-compact-${i + 1}`,
//     slotNumber: `GF-C${String(i + 1).padStart(2, "0")}`,
//     location: `Ground Floor - Compact ${String(i + 1).padStart(2, "0")}`,
//     type: "compact" as SlotType,
//     status: "available" as SlotStatus,
//   })),

//   // Ground Floor - EV Slots
//   ...Array.from({ length: 8 }, (_, i) => ({
//     id: `gf-ev-${i + 1}`,
//     slotNumber: `GF-EV${String(i + 1).padStart(2, "0")}`,
//     location: `Ground Floor - EV ${String(i + 1).padStart(2, "0")}`,
//     type: "ev" as SlotType,
//     status: "available" as SlotStatus,
//   })),

//   // Ground Floor - Handicap Accessible
//   ...Array.from({ length: 4 }, (_, i) => ({
//     id: `gf-handicap-${i + 1}`,
//     slotNumber: `GF-H${String(i + 1).padStart(2, "0")}`,
//     location: `Ground Floor - Accessible ${String(i + 1).padStart(2, "0")}`,
//     type: "handicap" as SlotType,
//     status: "available" as SlotStatus,
//   })),

//   // Ground Floor - Bike Slots
//   ...Array.from({ length: 30 }, (_, i) => ({
//     id: `gf-bike-${i + 1}`,
//     slotNumber: `GF-B${String(i + 1).padStart(2, "0")}`,
//     location: `Ground Floor - Bike ${String(i + 1).padStart(2, "0")}`,
//     type: "bike" as SlotType,
//     status: "available" as SlotStatus,
//   })),

//   // First Floor - Regular Car Slots
//   ...Array.from({ length: 25 }, (_, i) => ({
//     id: `f1-car-${i + 1}`,
//     slotNumber: `F1-${String(i + 1).padStart(2, "0")}`,
//     location: `First Floor - ${String(i + 1).padStart(2, "0")}`,
//     type: "regular" as SlotType,
//     status: "available" as SlotStatus,
//   })),

//   // First Floor - EV Slots
//   ...Array.from({ length: 6 }, (_, i) => ({
//     id: `f1-ev-${i + 1}`,
//     slotNumber: `F1-EV${String(i + 1).padStart(2, "0")}`,
//     location: `First Floor - EV ${String(i + 1).padStart(2, "0")}`,
//     type: "ev" as SlotType,
//     status: "available" as SlotStatus,
//   })),
// ]

export function ParkingProvider({ children }: { children: React.ReactNode }) {
  const [slots, setSlots] = useState<ParkingSlot[]>([])
  const [sessions, setSessions] = useState<ParkingSession[]>([])

    // Load slots from backend
  useEffect(() => {
    const fetchSlots = async () => {
      try {
        const res = await fetch("/api/slots")
        const json = await res.json()
        if (json.success && Array.isArray(json.data)) {

          const mappedSlots = json.data.map((slot: any) => ({
            id: slot._id || slot.id,
            slotNumber: slot.slotNumber,
            location: slot.location,
            type: slot.slotType, 
            status: slot.status,
          }))
          setSlots(mappedSlots)
        } else {
          console.error("Failed to load slots from API:", json.error)
        }
      } catch (error) {
        console.error("Error fetching slots:", error)
      }
    }

    fetchSlots()

    // Load sessions from localStorage
    const savedSessions = localStorage.getItem("parking-sessions")
    if (savedSessions) setSessions(JSON.parse(savedSessions))
  }, [])

  // Load data from localStorage on mount
  useEffect(() => {
    const savedSlots = localStorage.getItem("parking-slots")
    const savedSessions = localStorage.getItem("parking-sessions")

    if (savedSlots) {
      setSlots(JSON.parse(savedSlots))
    }
    if (savedSessions) {
      setSessions(JSON.parse(savedSessions))
    }
  }, [])

  // Save to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem("parking-slots", JSON.stringify(slots))
  }, [slots])

  useEffect(() => {
    localStorage.setItem("parking-sessions", JSON.stringify(sessions))
  }, [sessions])

  const addSession = (sessionData: Omit<ParkingSession, "id" | "vehicleId">) => {
    const newSession: ParkingSession = {
      ...sessionData,
      id: `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      vehicleId: `vehicle-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    }

    setSessions((prev) => [...prev, newSession])

    // Update slot status to occupied
    setSlots((prev) => prev.map((slot) => (slot.id === sessionData.slotId ? { ...slot, status: "occupied" } : slot)))
  }

  const completeSession = (sessionId: string) => {
    const session = sessions.find((s) => s.id === sessionId)
    if (!session) return

    const exitTime = new Date().toISOString()
    const duration = Math.ceil(
      (new Date(exitTime).getTime() - new Date(session.entryTime).getTime()) / (1000 * 60 * 60),
    )

    let billingAmount = 0
    if (session.billingType === "hourly") {
      // Hourly billing rates
      if (duration <= 1) billingAmount = 50
      else if (duration <= 3) billingAmount = 100
      else if (duration <= 6) billingAmount = 150
      else billingAmount = 200 // Max cap
    } else {
      billingAmount = session.billingAmount || 150 // Day pass
    }

    setSessions((prev) =>
      prev.map((s) =>
        s.id === sessionId ? { ...s, exitTime, status: "completed" as SessionStatus, duration, billingAmount } : s,
      ),
    )

    // Free up the slot
    setSlots((prev) => prev.map((slot) => (slot.id === session.slotId ? { ...slot, status: "available" } : slot)))
  }

  const updateSlotStatus = (slotId: string, status: SlotStatus) => {
    setSlots((prev) => prev.map((slot) => (slot.id === slotId ? { ...slot, status } : slot)))
  }

  const getAvailableSlots = (vehicleType: VehicleType): ParkingSlot[] => {
    const availableSlots = slots.filter((slot) => slot.status === "available")

    switch (vehicleType) {
      case "car":
        return availableSlots.filter((slot) => slot.type === "regular")
      case "bike":
        return availableSlots.filter((slot) => slot.type === "compact")
      case "ev":
        return availableSlots.filter((slot) => slot.type === "ev")
      case "handicap":
        return availableSlots.filter((slot) => slot.type === "handicap")
      default:
        return []
    }
  }

  const getSlotStats = () => {
    const total = slots.length
    const available = slots.filter((s) => s.status === "available").length
    const occupied = slots.filter((s) => s.status === "occupied").length
    const maintenance = slots.filter((s) => s.status === "maintenance").length

    const byType = {
      car: slots.filter((s) => s.type === "regular" || s.type === "compact").length,
      bike: slots.filter((s) => s.type === "bike").length,
      ev: slots.filter((s) => s.type === "ev").length,
      handicap: slots.filter((s) => s.type === "handicap").length,
    }

    return { total, available, occupied, maintenance, byType }
  }

  const getTotalRevenue = () => {
    return sessions
      .filter((s) => s.status === "completed" && s.billingAmount)
      .reduce((total, session) => total + (session.billingAmount || 0), 0)
  }

  const getSessionsByDateRange = (startDate: string, endDate: string) => {
    return sessions.filter((session) => {
      const sessionDate = new Date(session.entryTime).toDateString()
      const start = new Date(startDate).toDateString()
      const end = new Date(endDate).toDateString()
      return sessionDate >= start && sessionDate <= end
    })
  }

  return (
    <ParkingContext.Provider
      value={{
        slots,
        sessions,
        addSession,
        completeSession,
        updateSlotStatus,
        getAvailableSlots,
        getSlotStats,
        getTotalRevenue,
        getSessionsByDateRange,
      }}
    >
      {children}
    </ParkingContext.Provider>
  )
}

export function useParkingContext() {
  const context = useContext(ParkingContext)
  if (context === undefined) {
    throw new Error("useParkingContext must be used within a ParkingProvider")
  }
  return context
}
