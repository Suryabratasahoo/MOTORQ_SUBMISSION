"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Settings, MapPin, Wrench, CheckCircle, XCircle, Sparkles } from "lucide-react"
import { useParkingContext, type SlotStatus, type SlotType } from "./parking-context"
// import { toast } from "@/hooks/use-toast"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
}

const rowVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15,
    },
  },
}

export function SlotManagement() {
  const { slots, sessions, updateSlotStatus } = useParkingContext()
  const [filterType, setFilterType] = useState<string>("all")
  const [filterStatus, setFilterStatus] = useState<string>("all")

  const filteredSlots = slots.filter((slot) => {
    const matchesType = filterType === "all" || slot.type === filterType
    const matchesStatus = filterStatus === "all" || slot.status === filterStatus
    return matchesType && matchesStatus
  })

  const getStatusColor = (status: SlotStatus) => {
    switch (status) {
      case "available":
        return "bg-green-400 text-gunmetal border-gunmetal"
      case "occupied":
        return "bg-red-400 text-ivory border-gunmetal"
      case "maintenance":
        return "bg-yellow-400 text-gunmetal border-gunmetal"
    }
  }

  const getStatusIcon = (status: SlotStatus) => {
    switch (status) {
      case "available":
        return <CheckCircle className="h-4 w-4" />
      case "occupied":
        return <XCircle className="h-4 w-4" />
      case "maintenance":
        return <Wrench className="h-4 w-4" />
    }
  }

  const getStatusEmoji = (status: SlotStatus) => {
    switch (status) {
      case "available":
        return "✅"
      case "occupied":
        return "🚗"
      case "maintenance":
        return "🔧"
    }
  }

  const getTypeColor = (type: SlotType) => {
    switch (type) {
      case "regular":
        return "bg-blue-200 text-gunmetal"
      case "compact":
        return "bg-indigo-200 text-gunmetal"
      case "ev":
        return "bg-purple-200 text-gunmetal"
      case "handicap":
        return "bg-orange-200 text-gunmetal"
      case "bike":
        return "bg-green-200 text-gunmetal"
    }
  }

  const getTypeEmoji = (type: SlotType) => {
    switch (type) {
      case "regular":
        return "🚗"
      case "compact":
        return "🚙"
      case "ev":
        return "⚡"
      case "handicap":
        return "♿"
      case "bike":
        return "🏍️"
    }
  }

  const handleStatusChange = (slotId: string, newStatus: SlotStatus, slotNumber: string) => {
    if (newStatus === "maintenance") {
      const activeSession = sessions.find((s) => s.slotId === slotId && s.status === "active")
      if (activeSession) {
        // toast({
        //   title: "Cannot Set to Maintenance! 🚫",
        //   description: `Slot ${slotNumber} is currently occupied by ${activeSession.vehicleNumberPlate}`,
        //   variant: "destructive",
        // })
        return
      }
    }

    updateSlotStatus(slotId, newStatus)
    // toast({
    //   title: "Slot Status Updated! 🎉",
    //   description: `Slot ${slotNumber} is now ${newStatus.toUpperCase()}!`,
    // })
  }

  const getOccupiedVehicle = (slotId: string) => {
    return sessions.find((s) => s.slotId === slotId && s.status === "active")
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <Card className="bg-ivory border-4 border-gunmetal shadow-brutal-lg">
        <CardHeader>
          <CardTitle className="text-2xl font-black text-gunmetal flex items-center gap-3">
            <motion.div
              animate={{ rotate: [0, 90, 180, 270, 360] }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            >
              <Settings className="h-8 w-8 text-blush" />
            </motion.div>
            🔧 SLOT MANAGEMENT
            <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}>
              <Sparkles className="h-6 w-6 text-blush" />
            </motion.div>
          </CardTitle>
          <CardDescription className="font-bold text-gunmetal/70 text-lg">
            Manage parking slot status and maintenance like a pro! 🛠️
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="flex gap-4">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Select value={filterType} onValueChange={setFilterType}>
                  <SelectTrigger className="w-48 border-4 border-gunmetal shadow-brutal font-black text-gunmetal bg-timberwolf h-12">
                    <SelectValue placeholder="Filter by type" />
                  </SelectTrigger>
                  <SelectContent className="border-4 border-gunmetal shadow-brutal bg-ivory">
                    <SelectItem value="all" className="font-bold">
                      🌟 All Types
                    </SelectItem>
                    <SelectItem value="regular" className="font-bold">
                      🚗 Regular
                    </SelectItem>
                    <SelectItem value="compact" className="font-bold">
                      🚙 Compact
                    </SelectItem>
                    <SelectItem value="ev" className="font-bold">
                      ⚡ EV
                    </SelectItem>
                    <SelectItem value="handicap" className="font-bold">
                      ♿ Accessible
                    </SelectItem>
                    <SelectItem value="bike" className="font-bold">
                      🏍️ Bike
                    </SelectItem>
                  </SelectContent>
                </Select>
              </motion.div>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-48 border-4 border-gunmetal shadow-brutal font-black text-gunmetal bg-timberwolf h-12">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent className="border-4 border-gunmetal shadow-brutal bg-ivory">
                    <SelectItem value="all" className="font-bold">
                      🌟 All Status
                    </SelectItem>
                    <SelectItem value="available" className="font-bold">
                      ✅ Available
                    </SelectItem>
                    <SelectItem value="occupied" className="font-bold">
                      🚗 Occupied
                    </SelectItem>
                    <SelectItem value="maintenance" className="font-bold">
                      🔧 Maintenance
                    </SelectItem>
                  </SelectContent>
                </Select>
              </motion.div>
            </div>

            <motion.div
              className="border-4 border-gunmetal shadow-brutal-lg bg-ivory overflow-hidden"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <Table>
                <TableHeader>
                  <TableRow className="bg-timberwolf border-b-4 border-gunmetal">
                    <TableHead className="font-black text-gunmetal text-lg py-4">📍 SLOT</TableHead>
                    <TableHead className="font-black text-gunmetal text-lg py-4">🏷️ TYPE</TableHead>
                    <TableHead className="font-black text-gunmetal text-lg py-4">📊 STATUS</TableHead>
                    <TableHead className="font-black text-gunmetal text-lg py-4">🚗 VEHICLE</TableHead>
                    <TableHead className="font-black text-gunmetal text-lg py-4">⚡ ACTIONS</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <AnimatePresence>
                    {filteredSlots.map((slot, index) => {
                      const occupiedVehicle = getOccupiedVehicle(slot.id)

                      return (
                        <motion.tr
                          key={slot.id}
                          
                          initial="hidden"
                          animate="visible"
                          exit={{ opacity: 0, x: -100 }}
                          transition={{ delay: index * 0.02 }}
                          className="border-b-2 border-gunmetal hover:bg-sage transition-colors"
                          whileHover={{ scale: 1.01 }}
                        >
                          <TableCell className="py-4">
                            <div className="flex items-center gap-3">
                              <MapPin className="h-5 w-5 text-gunmetal/50" />
                              <div>
                                <div className="font-black text-gunmetal text-lg font-mono">{slot.slotNumber}</div>
                                <div className="font-bold text-gunmetal/70 text-sm">{slot.location}</div>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell className="py-4">
                            <Badge
                              className={`font-black border-2 border-gunmetal ${getTypeColor(slot.type)} flex items-center gap-1 w-fit`}
                            >
                              <span className="text-lg">{getTypeEmoji(slot.type)}</span>
                              {slot.type.toUpperCase()}
                            </Badge>
                          </TableCell>
                          <TableCell className="py-4">
                            <motion.div
                              whileHover={{ scale: 1.1 }}
                              transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            >
                              <Badge
                                className={`${getStatusColor(slot.status)} flex items-center gap-2 w-fit font-black border-4 px-3 py-1`}
                              >
                                <span className="text-lg">{getStatusEmoji(slot.status)}</span>
                                {getStatusIcon(slot.status)}
                                {slot.status.toUpperCase()}
                              </Badge>
                            </motion.div>
                          </TableCell>
                          <TableCell className="py-4">
                            {occupiedVehicle ? (
                              <div className="bg-blush/20 border-2 border-gunmetal p-2 rounded">
                                <div className="font-black text-gunmetal">{occupiedVehicle.vehicleNumberPlate}</div>
                                <div className="font-bold text-gunmetal/70 text-sm capitalize">
                                  {occupiedVehicle.vehicleType}
                                </div>
                              </div>
                            ) : (
                              <span className="text-gunmetal/40 font-bold text-lg">➖</span>
                            )}
                          </TableCell>
                          <TableCell className="py-4">
                            <div className="flex gap-2">
                              {slot.status !== "available" && (
                                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                                  <Button
                                    size="sm"
                                    onClick={() => handleStatusChange(slot.id, "available", slot.slotNumber)}
                                    disabled={slot.status === "occupied"}
                                    className="bg-green-400 hover:bg-green-500 text-gunmetal border-4 border-gunmetal shadow-brutal font-black disabled:opacity-50"
                                  >
                                    ✅ AVAILABLE
                                  </Button>
                                </motion.div>
                              )}
                              {slot.status !== "maintenance" && (
                                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                                  <Button
                                    size="sm"
                                    onClick={() => handleStatusChange(slot.id, "maintenance", slot.slotNumber)}
                                    disabled={slot.status === "occupied"}
                                    className="bg-yellow-400 hover:bg-yellow-500 text-gunmetal border-4 border-gunmetal shadow-brutal font-black disabled:opacity-50 flex items-center gap-1"
                                  >
                                    <Wrench className="h-3 w-3" />🔧 MAINTENANCE
                                  </Button>
                                </motion.div>
                              )}
                            </div>
                          </TableCell>
                        </motion.tr>
                      )
                    })}
                  </AnimatePresence>
                </TableBody>
              </Table>
            </motion.div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
