"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Car, Bike, Zap, Accessibility, Search, Clock, MapPin, LogOut, AlertTriangle, Sparkles } from "lucide-react"
import { useParkingContext, type VehicleType } from "./parking-context"
// import { toast } from "@/hooks/use-toast"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { Download, Printer, X } from "lucide-react"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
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

export function ActiveSessions() {
  const { sessions, slots, completeSession } = useParkingContext()
  const [searchTerm, setSearchTerm] = useState("")
  const [showReceipt, setShowReceipt] = useState(false)
  const [receiptData, setReceiptData] = useState<any>(null)

  const activeSessions = sessions.filter((session) => session.status === "active")

  const filteredSessions = activeSessions.filter((session) =>
    session.vehicleNumberPlate.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getVehicleIcon = (type: VehicleType) => {
    const iconClass = "h-5 w-5"
    switch (type) {
      case "car":
        return <Car className={`${iconClass} text-blue-600`} />
      case "bike":
        return <Bike className={`${iconClass} text-green-600`} />
      case "ev":
        return <Zap className={`${iconClass} text-purple-600`} />
      case "handicap":
        return <Accessibility className={`${iconClass} text-orange-600`} />
    }
  }

  const getVehicleEmoji = (type: VehicleType) => {
    switch (type) {
      case "car":
        return "🚗"
      case "bike":
        return "🏍️"
      case "ev":
        return "⚡"
      case "handicap":
        return "♿"
    }
  }

  const getDuration = (entryTime: string) => {
    const now = new Date()
    const entry = new Date(entryTime)
    const diffMs = now.getTime() - entry.getTime()
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
    const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60))

    if (diffHours > 0) {
      return `${diffHours}h ${diffMinutes}m`
    }
    return `${diffMinutes}m`
  }

  const isOverstay = (entryTime: string) => {
    const now = new Date()
    const entry = new Date(entryTime)
    const diffHours = (now.getTime() - entry.getTime()) / (1000 * 60 * 60)
    return diffHours > 6
  }

  const handleCheckOut = (sessionId: string, numberPlate: string) => {
    const session = sessions.find((s) => s.id === sessionId)
    if (!session) return

    const exitTime = new Date().toISOString()
    const duration = Math.ceil(
      (new Date(exitTime).getTime() - new Date(session.entryTime).getTime()) / (1000 * 60 * 60),
    )

    let billingAmount = 0
    if (session.billingType === "hourly") {
      if (duration <= 1) billingAmount = 50
      else if (duration <= 3) billingAmount = 100
      else if (duration <= 6) billingAmount = 150
      else billingAmount = 200
    } else {
      billingAmount = session.billingAmount || 150
    }

    const slot = getSlotInfo(session.slotId)

    // Generate receipt data
    const receipt = {
      receiptNumber: `RCP${Date.now()}`,
      sessionId: session.id,
      vehicleNumberPlate: numberPlate,
      vehicleType: session.vehicleType,
      slotNumber: slot?.slotNumber,
      slotLocation: slot?.location,
      entryTime: session.entryTime,
      exitTime,
      duration,
      billingType: session.billingType,
      baseAmount: billingAmount,
      tax: Math.round(billingAmount * 0.18),
      totalAmount: billingAmount + Math.round(billingAmount * 0.18),
      paymentMethod: "Cash",
      operatorName: "System Operator",
    }

    setReceiptData(receipt)
    setShowReceipt(true)

    // Complete the session
    completeSession(sessionId)

    // toast({
    //   title: "Success! 🎉",
    //   description: `${numberPlate} has been checked out successfully!`,
    // })
  }

  const getSlotInfo = (slotId: string) => {
    return slots.find((slot) => slot.id === slotId)
  }

  const ReceiptModal = () => {
    if (!receiptData) return null

    const printReceipt = () => {
      window.print()
    }

    const downloadReceipt = () => {
      // Create a simple text receipt for download
      const receiptText = `
MALL PARKING RECEIPT
====================
Receipt #: ${receiptData.receiptNumber}
Date: ${new Date(receiptData.exitTime).toLocaleString()}

VEHICLE DETAILS
Vehicle: ${receiptData.vehicleNumberPlate}
Type: ${receiptData.vehicleType.toUpperCase()}

PARKING DETAILS
Slot: ${receiptData.slotNumber}
Location: ${receiptData.slotLocation}
Entry: ${new Date(receiptData.entryTime).toLocaleString()}
Exit: ${new Date(receiptData.exitTime).toLocaleString()}
Duration: ${receiptData.duration}h

BILLING DETAILS
Billing Type: ${receiptData.billingType.toUpperCase()}
Base Amount: ₹${receiptData.baseAmount}
Tax (18%): ₹${receiptData.tax}
Total Amount: ₹${receiptData.totalAmount}

Payment Method: ${receiptData.paymentMethod}
Operator: ${receiptData.operatorName}

Thank you for parking with us!
Visit again! 🚗✨
      `

      const blob = new Blob([receiptText], { type: "text/plain" })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `receipt-${receiptData.receiptNumber}.txt`
      a.click()
      URL.revokeObjectURL(url)
    }

    return (
      <Dialog open={showReceipt} onOpenChange={setShowReceipt}>
        <DialogContent className="max-w-md bg-ivory border-4 border-gunmetal shadow-brutal-xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-black text-gunmetal flex items-center gap-2">
              🧾 PARKING RECEIPT
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              >
                <Sparkles className="h-6 w-6 text-blush" />
              </motion.div>
            </DialogTitle>
            <DialogDescription className="font-bold text-gunmetal/70">
              Your parking session receipt is ready! 🎉
            </DialogDescription>
          </DialogHeader>

          <motion.div
            className="space-y-6 p-6 bg-white border-4 border-gunmetal shadow-brutal"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
          >
            {/* Header */}
            <div className="text-center border-b-4 border-gunmetal pb-4">
              <h2 className="text-2xl font-black text-gunmetal">🅿️ MALL PARKING</h2>
              <p className="font-bold text-gunmetal/70">Official Parking Receipt</p>
              <p className="font-mono text-sm font-bold text-gunmetal">#{receiptData.receiptNumber}</p>
              <p className="text-sm font-bold text-gunmetal/60">{new Date(receiptData.exitTime).toLocaleString()}</p>
            </div>

            {/* Vehicle Details */}
            <div className="space-y-3">
              <h3 className="font-black text-gunmetal text-lg border-b-2 border-gunmetal pb-1">🚗 VEHICLE DETAILS</h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="font-bold text-gunmetal/70">Vehicle:</span>
                  <p className="font-black text-gunmetal text-lg">{receiptData.vehicleNumberPlate}</p>
                </div>
                <div>
                  <span className="font-bold text-gunmetal/70">Type:</span>
                  <p className="font-bold text-gunmetal capitalize">{receiptData.vehicleType}</p>
                </div>
              </div>
            </div>

            {/* Parking Details */}
            <div className="space-y-3">
              <h3 className="font-black text-gunmetal text-lg border-b-2 border-gunmetal pb-1">📍 PARKING DETAILS</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="font-bold text-gunmetal/70">Slot:</span>
                  <span className="font-black text-gunmetal">{receiptData.slotNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold text-gunmetal/70">Location:</span>
                  <span className="font-bold text-gunmetal">{receiptData.slotLocation}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold text-gunmetal/70">Entry:</span>
                  <span className="font-bold text-gunmetal">{new Date(receiptData.entryTime).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold text-gunmetal/70">Exit:</span>
                  <span className="font-bold text-gunmetal">{new Date(receiptData.exitTime).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold text-gunmetal/70">Duration:</span>
                  <span className="font-black text-gunmetal text-lg">{receiptData.duration}h</span>
                </div>
              </div>
            </div>

            <Separator className="border-2 border-gunmetal" />

            {/* Billing Details */}
            <div className="space-y-3">
              <h3 className="font-black text-gunmetal text-lg border-b-2 border-gunmetal pb-1">💰 BILLING DETAILS</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="font-bold text-gunmetal/70">Billing Type:</span>
                  <Badge className="bg-timberwolf text-gunmetal border-2 border-gunmetal font-black">
                    {receiptData.billingType.toUpperCase()}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold text-gunmetal/70">Base Amount:</span>
                  <span className="font-bold text-gunmetal">₹{receiptData.baseAmount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold text-gunmetal/70">Tax (18%):</span>
                  <span className="font-bold text-gunmetal">₹{receiptData.tax}</span>
                </div>
                <Separator className="border-gunmetal" />
                <div className="flex justify-between text-lg">
                  <span className="font-black text-gunmetal">TOTAL AMOUNT:</span>
                  <span className="font-black text-blush text-xl">₹{receiptData.totalAmount}</span>
                </div>
              </div>
            </div>

            <Separator className="border-2 border-gunmetal" />

            {/* Payment Details */}
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="font-bold text-gunmetal/70">Payment Method:</span>
                <span className="font-bold text-gunmetal">{receiptData.paymentMethod}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-bold text-gunmetal/70">Operator:</span>
                <span className="font-bold text-gunmetal">{receiptData.operatorName}</span>
              </div>
            </div>

            {/* Footer */}
            <div className="text-center pt-4 border-t-4 border-gunmetal">
              <p className="font-black text-gunmetal text-lg">Thank you for parking with us! 🚗✨</p>
              <p className="font-bold text-gunmetal/70 text-sm">Visit again soon!</p>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <motion.div className="flex-1" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={printReceipt}
                className="w-full bg-blue-400 hover:bg-blue-500 text-gunmetal border-4 border-gunmetal shadow-brutal font-black flex items-center gap-2"
              >
                <Printer className="h-4 w-4" />
                🖨️ PRINT
              </Button>
            </motion.div>
            <motion.div className="flex-1" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={downloadReceipt}
                className="w-full bg-green-400 hover:bg-green-500 text-gunmetal border-4 border-gunmetal shadow-brutal font-black flex items-center gap-2"
              >
                <Download className="h-4 w-4" />📥 DOWNLOAD
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={() => setShowReceipt(false)}
                variant="outline"
                className="bg-red-400 hover:bg-red-500 text-gunmetal border-4 border-gunmetal shadow-brutal font-black"
              >
                <X className="h-4 w-4" />
              </Button>
            </motion.div>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <Card className="bg-ivory border-4 border-gunmetal shadow-brutal-lg">
        <CardHeader>
          <CardTitle className="text-2xl font-black text-gunmetal flex items-center gap-3">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            >
              <Clock className="h-8 w-8 text-blush" />
            </motion.div>
            ⏰ ACTIVE PARKING SESSIONS
            <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}>
              <Sparkles className="h-6 w-6 text-blush" />
            </motion.div>
          </CardTitle>
          <CardDescription className="font-bold text-gunmetal/70 text-lg">
            Manage currently parked vehicles ({activeSessions.length} active sessions) 🚗💨
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <motion.div
              className="relative"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <Search className="absolute left-4 top-4 h-6 w-6 text-gunmetal/50" />
              <Input
                placeholder="Search by number plate..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-14 border-4 border-gunmetal shadow-brutal font-bold text-gunmetal placeholder:text-gunmetal/50 bg-ivory focus:bg-sage transition-colors h-16 text-xl"
              />
            </motion.div>

            {filteredSessions.length === 0 ? (
              <motion.div
                className="text-center py-12 bg-timberwolf border-4 border-gunmetal shadow-brutal"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
              >
                <div className="text-6xl mb-4">🏜️</div>
                <div className="text-2xl font-black text-gunmetal mb-2">
                  {activeSessions.length === 0 ? "NO ACTIVE SESSIONS!" : "NO MATCHES FOUND!"}
                </div>
                <div className="font-bold text-gunmetal/70">
                  {activeSessions.length === 0
                    ? "All quiet on the parking front! 🤫"
                    : "Try a different search term! 🔍"}
                </div>
              </motion.div>
            ) : (
              <motion.div
                className="border-4 border-gunmetal shadow-brutal-lg bg-ivory overflow-hidden"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <Table>
                  <TableHeader>
                    <TableRow className="bg-timberwolf border-b-4 border-gunmetal">
                      <TableHead className="font-black text-gunmetal text-lg py-4">🚗 VEHICLE</TableHead>
                      <TableHead className="font-black text-gunmetal text-lg py-4">📍 SLOT</TableHead>
                      <TableHead className="font-black text-gunmetal text-lg py-4">🕐 ENTRY TIME</TableHead>
                      <TableHead className="font-black text-gunmetal text-lg py-4">⏱️ DURATION</TableHead>
                      <TableHead className="font-black text-gunmetal text-lg py-4">💳 BILLING</TableHead>
                      <TableHead className="font-black text-gunmetal text-lg py-4">📊 STATUS</TableHead>
                      <TableHead className="font-black text-gunmetal text-lg py-4">⚡ ACTIONS</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <AnimatePresence>
                      {filteredSessions.map((session, index) => {
                        const slot = getSlotInfo(session.slotId)
                        const duration = getDuration(session.entryTime)
                        const overstay = isOverstay(session.entryTime)

                        return (
                          <motion.tr
                            key={session.id}
                            // variants={rowVariants}
                            initial="hidden"
                            animate="visible"
                            exit={{ opacity: 0, x: -100 }}
                            transition={{ delay: index * 0.1 }}
                            className={`border-b-2 border-gunmetal hover:bg-sage transition-colors ${overstay ? "bg-red-100" : "bg-ivory"}`}
                            whileHover={{ scale: 1.01 }}
                          >
                            <TableCell className="py-4">
                              <div className="flex items-center gap-3">
                                <span className="text-2xl">{getVehicleEmoji(session.vehicleType)}</span>
                                {getVehicleIcon(session.vehicleType)}
                                <div>
                                  <div className="font-black text-gunmetal text-lg">{session.vehicleNumberPlate}</div>
                                  <div className="font-bold text-gunmetal/70 uppercase text-sm">
                                    {session.vehicleType}
                                  </div>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell className="py-4">
                              <div className="flex items-center gap-2">
                                <MapPin className="h-4 w-4 text-gunmetal/50" />
                                <span className="font-black text-gunmetal font-mono">{slot?.slotNumber}</span>
                              </div>
                              <div className="text-sm font-bold text-gunmetal/70">{slot?.location}</div>
                            </TableCell>
                            <TableCell className="py-4">
                              <div className="font-bold text-gunmetal">
                                {new Date(session.entryTime).toLocaleString()}
                              </div>
                            </TableCell>
                            <TableCell className="py-4">
                              <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4 text-gunmetal/50" />
                                <span className={`font-black ${overstay ? "text-red-600 text-lg" : "text-gunmetal"}`}>
                                  {duration}
                                </span>
                              </div>
                            </TableCell>
                            <TableCell className="py-4">
                              <Badge
                                className={`font-black border-2 border-gunmetal ${session.billingType === "daypass" ? "bg-blush text-ivory" : "bg-timberwolf text-gunmetal"}`}
                              >
                                {session.billingType === "daypass" ? "🎫 DAY PASS (₹150)" : "⏰ HOURLY"}
                              </Badge>
                            </TableCell>
                            <TableCell className="py-4">
                              <div className="flex items-center gap-2">
                                {overstay && (
                                  <>
                                    <motion.div
                                      animate={{ scale: [1, 1.2, 1] }}
                                      transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
                                    >
                                      <AlertTriangle className="h-5 w-5 text-red-500" />
                                    </motion.div>
                                    <Badge className="bg-red-500 text-ivory border-2 border-gunmetal font-black">
                                      🚨 OVERSTAY
                                    </Badge>
                                  </>
                                )}
                                {!overstay && (
                                  <Badge className="bg-green-400 text-gunmetal border-2 border-gunmetal font-black">
                                    ✅ ACTIVE
                                  </Badge>
                                )}
                              </div>
                            </TableCell>
                            <TableCell className="py-4">
                              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                                <Button
                                  onClick={() => handleCheckOut(session.id, session.vehicleNumberPlate)}
                                  className="flex items-center gap-2 bg-blush hover:bg-blush/90 text-ivory border-4 border-gunmetal shadow-brutal font-black"
                                >
                                  <LogOut className="h-4 w-4" />
                                  CHECK OUT 🚪
                                </Button>
                              </motion.div>
                            </TableCell>
                          </motion.tr>
                        )
                      })}
                    </AnimatePresence>
                  </TableBody>
                </Table>
              </motion.div>
            )}
          </div>
        </CardContent>
      </Card>
      <ReceiptModal />
    </motion.div>
  )
}
