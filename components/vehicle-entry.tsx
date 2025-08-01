"use client"

import type React from "react"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Badge } from "@/components/ui/badge"
import { Car, Bike, Zap, Accessibility, MapPin, Sparkles, CheckCircle } from "lucide-react"
import { useParkingContext, type VehicleType, type BillingType } from "./parking-context"
// import { toast } from "@/hooks/use-toast"

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15,
    },
  },
}

const buttonVariants = {
  idle: { scale: 1 },
  hover: {
    scale: 1.05,
    boxShadow: "8px 8px 0px #2C363F",
    transition: { duration: 0.2 },
  },
  tap: { scale: 0.95 },
}

export function VehicleEntry() {
  const { addSession, getAvailableSlots } = useParkingContext()
  const [numberPlate, setNumberPlate] = useState("")
  const [vehicleType, setVehicleType] = useState<VehicleType>("car")
  const [billingType, setBillingType] = useState<BillingType>("hourly")
  const [selectedSlot, setSelectedSlot] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const availableSlots = getAvailableSlots(vehicleType)
  const nearestSlot = availableSlots[0]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!numberPlate.trim()) {
    //   toast({
    //     title: "Oops! 🚫",
    //     description: "Please enter a valid number plate, buddy!",
    //     variant: "destructive",
    //   })
      return
    }

    if (!selectedSlot && !nearestSlot) {
    //   toast({
    //     title: "No Space! 😅",
    //     description: "No available slots for this vehicle type. Try again later!",
    //     variant: "destructive",
    //   })
      return
    }

    setIsSubmitting(true)

    try {
      const slotToUse = selectedSlot || nearestSlot.id
      const billingAmount = billingType === "daypass" ? 150 : undefined

      addSession({
        vehicleNumberPlate: numberPlate.toUpperCase(),
        vehicleType,
        slotId: slotToUse,
        entryTime: new Date().toISOString(),
        status: "active",
        billingType,
        billingAmount,
      })

      setShowSuccess(true)
      setTimeout(() => setShowSuccess(false), 3000)

    //   toast({
    //     title: "Success! 🎉",
    //     description: `${numberPlate.toUpperCase()} is parked at ${availableSlots.find((s) => s.id === slotToUse)?.slotNumber}!`,
    //   })

      // Reset form
      setNumberPlate("")
      setSelectedSlot("")
      setBillingType("hourly")
    } catch (error) {
    //   toast({
    //     title: "Error! 💥",
    //     description: "Failed to check in vehicle. Try again!",
    //     variant: "destructive",
    //   })
    } finally {
      setIsSubmitting(false)
    }
  }

  const getVehicleIcon = (type: VehicleType) => {
    switch (type) {
      case "car":
        return <Car className="h-6 w-6" />
      case "bike":
        return <Bike className="h-6 w-6" />
      case "ev":
        return <Zap className="h-6 w-6" />
      case "handicap":
        return <Accessibility className="h-6 w-6" />
    }
  }

  const getVehicleColor = (type: VehicleType) => {
    switch (type) {
      case "car":
        return "bg-blue-200 border-blue-400 hover:bg-blue-300"
      case "bike":
        return "bg-green-200 border-green-400 hover:bg-green-300"
      case "ev":
        return "bg-purple-200 border-purple-400 hover:bg-purple-300"
      case "handicap":
        return "bg-orange-200 border-orange-400 hover:bg-orange-300"
    }
  }

  return (
    <motion.div initial="hidden" animate="visible">
      <Card className="bg-ivory border-4 border-gunmetal shadow-brutal-lg relative overflow-hidden">
        <AnimatePresence>
          {showSuccess && (
            <motion.div
              className="absolute inset-0 bg-green-400 border-4 border-gunmetal z-50 flex items-center justify-center"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 180 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
            >
              <div className="text-center">
                <motion.div
                  animate={{ scale: [1, 1.2, 1], rotate: [0, 360, 0] }}
                  transition={{ duration: 1, repeat: 2 }}
                >
                  <CheckCircle className="h-16 w-16 text-gunmetal mx-auto mb-4" />
                </motion.div>
                <h3 className="text-2xl font-black text-gunmetal">VEHICLE CHECKED IN! 🎉</h3>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <CardHeader>
          <CardTitle className="text-2xl font-black text-gunmetal flex items-center gap-2">
            🚗 VEHICLE ENTRY
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            >
              <Sparkles className="h-6 w-6 text-blush" />
            </motion.div>
          </CardTitle>
          <CardDescription className="font-bold text-gunmetal/70">
            Check in a new vehicle and get them parked! 🅿️
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-3">
              <Label htmlFor="numberPlate" className="text-lg font-black text-gunmetal uppercase tracking-wide">
                📝 Number Plate
              </Label>
              <Input
                id="numberPlate"
                placeholder="e.g., MH12AB1234"
                value={numberPlate}
                onChange={(e) => setNumberPlate(e.target.value)}
                className="uppercase border-4 border-gunmetal shadow-brutal font-black text-gunmetal placeholder:text-gunmetal/50 bg-ivory focus:bg-sage transition-colors h-14 text-xl"
              />
            </div>

            <div className="space-y-4">
              <Label className="text-lg font-black text-gunmetal uppercase tracking-wide">🚙 Vehicle Type</Label>
              <RadioGroup
                value={vehicleType}
                onValueChange={(value) => {
                  setVehicleType(value as VehicleType)
                  setSelectedSlot("")
                }}
                className="grid grid-cols-2 gap-4"
              >
                {[
                  { value: "car", label: "Car", icon: Car, emoji: "🚗" },
                  { value: "bike", label: "Bike", icon: Bike, emoji: "🏍️" },
                  { value: "ev", label: "Electric", icon: Zap, emoji: "⚡" },
                  { value: "handicap", label: "Accessible", icon: Accessibility, emoji: "♿" },
                ].map((vehicle) => (
                  <motion.div key={vehicle.value} whileHover={{ scale: 1.05, rotate: 1 }} whileTap={{ scale: 0.95 }}>
                    <div
                      className={`flex items-center space-x-3 border-4 border-gunmetal shadow-brutal p-4 cursor-pointer transition-all hover:shadow-brutal-lg ${getVehicleColor(vehicle.value as VehicleType)}`}
                    >
                      <RadioGroupItem value={vehicle.value} id={vehicle.value} className="border-4 border-gunmetal" />
                      <Label
                        htmlFor={vehicle.value}
                        className="flex items-center gap-3 cursor-pointer font-black text-gunmetal"
                      >
                        <span className="text-2xl">{vehicle.emoji}</span>
                        <vehicle.icon className="h-6 w-6" />
                        {vehicle.label}
                      </Label>
                    </div>
                  </motion.div>
                ))}
              </RadioGroup>
            </div>

            <div className="space-y-4">
              <Label className="text-lg font-black text-gunmetal uppercase tracking-wide">💳 Billing Type</Label>
              <RadioGroup
                value={billingType}
                onValueChange={(value) => setBillingType(value as BillingType)}
                className="grid grid-cols-2 gap-4"
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <div className="flex items-center space-x-3 border-4 border-gunmetal shadow-brutal p-4 bg-timberwolf hover:bg-sage transition-colors cursor-pointer">
                    <RadioGroupItem value="hourly" id="hourly" className="border-4 border-gunmetal" />
                    <Label htmlFor="hourly" className="cursor-pointer font-black text-gunmetal">
                      <div>
                        <div className="font-black text-lg">⏰ HOURLY PARKING</div>
                        <div className="text-sm font-bold text-gunmetal/70">Pay on exit - flexible!</div>
                      </div>
                    </Label>
                  </div>
                </motion.div>

                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <div className="flex items-center space-x-3 border-4 border-gunmetal shadow-brutal p-4 bg-blush hover:bg-blush/80 transition-colors cursor-pointer">
                    <RadioGroupItem value="daypass" id="daypass" className="border-4 border-gunmetal" />
                    <Label htmlFor="daypass" className="cursor-pointer font-black text-ivory">
                      <div>
                        <div className="font-black text-lg">🎫 DAY PASS</div>
                        <div className="text-sm font-bold text-ivory/80">₹150 flat rate - all day!</div>
                      </div>
                    </Label>
                  </div>
                </motion.div>
              </RadioGroup>
            </div>

            {availableSlots.length > 0 && (
              <motion.div
                className="space-y-4"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                transition={{ duration: 0.3 }}
              >
                <Label className="text-lg font-black text-gunmetal uppercase tracking-wide">🎯 Slot Assignment</Label>
                <div className="space-y-4">
                  {nearestSlot && (
                    <motion.div
                      className="p-4 bg-green-200 border-4 border-gunmetal shadow-brutal"
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <MapPin className="h-6 w-6 text-gunmetal" />
                          <span className="font-black text-gunmetal text-lg">
                            🎯 AUTO-ASSIGNED: {nearestSlot.slotNumber}
                          </span>
                        </div>
                        <Badge className="bg-green-500 text-ivory border-2 border-gunmetal font-black px-3 py-1">
                          RECOMMENDED ⭐
                        </Badge>
                      </div>
                      <p className="font-bold text-gunmetal/70 mt-2">📍 {nearestSlot.location}</p>
                    </motion.div>
                  )}

                  <div className="space-y-3">
                    <Label htmlFor="slotOverride" className="font-black text-gunmetal">
                      🔄 Manual Override (Optional)
                    </Label>
                    <Select value={selectedSlot} onValueChange={setSelectedSlot}>
                      <SelectTrigger className="border-4 border-gunmetal shadow-brutal font-black text-gunmetal bg-timberwolf h-12">
                        <SelectValue placeholder="Choose a different slot..." />
                      </SelectTrigger>
                      <SelectContent className="border-4 border-gunmetal shadow-brutal bg-amber-200">
                        {availableSlots.slice(0, 10).map((slot) => (
                          <SelectItem key={slot.id} value={slot.id} className="font-bold">
                            {slot.slotNumber} - {slot.location}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </motion.div>
            )}

            {availableSlots.length === 0 && (
              <motion.div
                className="p-6 bg-red-200 border-4 border-gunmetal shadow-brutal"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
              >
                <p className="text-gunmetal font-black text-xl mb-2">🚫 NO AVAILABLE SLOTS!</p>
                <p className="text-gunmetal font-bold">
                  No slots available for {vehicleType} vehicles. Please try a different vehicle type or wait! 😅
                </p>
              </motion.div>
            )}

            <motion.div variants={buttonVariants} initial="idle" whileHover="hover" whileTap="tap">
              <Button
                type="submit"
                className="w-full h-16 text-xl font-black bg-blush hover:bg-blush/90 text-ivory border-4 border-gunmetal shadow-brutal disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={isSubmitting || availableSlots.length === 0}
              >
                {isSubmitting ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                    className="flex items-center gap-2"
                  >
                    <Sparkles className="h-6 w-6" />
                    CHECKING IN...
                  </motion.div>
                ) : (
                  "🚗 CHECK IN VEHICLE 🎉"
                )}
              </Button>
            </motion.div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  )
}
