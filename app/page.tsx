"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Car, Bike, Zap, Accessibility, Search, Plus, Settings, BarChart3, Clock, Sparkles } from "lucide-react"
import { VehicleEntry } from "@/components/vehicle-entry"
import { ActiveSessions } from "@/components/active-sessions"
import { SlotManagement } from "@/components/slot-management"
import { BillingReports } from "@/components/billing-reports"
import { ParkingProvider, useParkingContext } from "@/components/parking-context"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 10,
    },
  },
}

const bounceVariants = {
  hover: {
    scale: 1.05,
    rotate: [0, -1, 1, 0],
    transition: {
      duration: 0.3,
      rotate: {
        repeat: Number.POSITIVE_INFINITY,
        duration: 2,
      },
    },
  },
}

function DashboardContent() {
  const { slots, sessions, getSlotStats, getTotalRevenue } = useParkingContext()
  const [searchPlate, setSearchPlate] = useState("")
  const [filterType, setFilterType] = useState("all")

  const stats = getSlotStats()
  const totalRevenue = getTotalRevenue()

  const filteredSessions = sessions.filter((session) => {
    const matchesSearch = session.vehicleNumberPlate.toLowerCase().includes(searchPlate.toLowerCase())
    const matchesFilter = filterType === "all" || session.vehicleType === filterType
    return session.status === "active" && matchesSearch && matchesFilter
  })

  return (
    <div className="min-h-screen bg-ivory">
      {/* Header */}
      <motion.div
        className="border-b-4 border-gunmetal bg-timberwolf shadow-brutal"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
      >
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
              <h1 className="text-4xl font-black text-gunmetal mb-2 tracking-tight">🅿️ MALL PARKING</h1>
              <p className="text-gunmetal/70 font-bold">Manage parking operations like a boss! 🚗✨</p>
            </motion.div>
            <motion.div className="flex items-center gap-3" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Badge className="bg-blush text-ivory border-4 border-gunmetal shadow-brutal px-4 py-2 text-lg font-black">
                💰 ₹{totalRevenue.toLocaleString()}
              </Badge>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              >
                <Sparkles className="h-8 w-8 text-blush" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <div className="container mx-auto px-6 py-8">
        {/* Stats Overview */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div whileHover="hover">
            <Card className="bg-ivory border-4 border-gunmetal shadow-brutal-lg hover:shadow-brutal-xl transition-all duration-300 hover:-translate-y-1">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-black text-gunmetal uppercase tracking-wide">Total Slots</CardTitle>
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                >
                  <Settings className="h-6 w-6 text-blush" />
                </motion.div>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-black text-gunmetal">{stats.total}</div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div  whileHover="hover">
            <Card className="bg-sage border-4 border-gunmetal shadow-brutal-lg hover:shadow-brutal-xl transition-all duration-300 hover:-translate-y-1">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-black text-gunmetal uppercase tracking-wide">Available</CardTitle>
                <div className="h-4 w-4 rounded-full bg-green-500 border-2 border-gunmetal animate-pulse"></div>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-black text-gunmetal">{stats.available}</div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div  whileHover="hover">
            <Card className="bg-blush border-4 border-gunmetal shadow-brutal-lg hover:shadow-brutal-xl transition-all duration-300 hover:-translate-y-1">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-black text-ivory uppercase tracking-wide">Occupied</CardTitle>
                <div className="h-4 w-4 rounded-full bg-red-500 border-2 border-gunmetal animate-bounce"></div>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-black text-ivory">{stats.occupied}</div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div  whileHover="hover">
            <Card className="bg-yellow-300 border-4 border-gunmetal shadow-brutal-lg hover:shadow-brutal-xl transition-all duration-300 hover:-translate-y-1">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-black text-gunmetal uppercase tracking-wide">Maintenance</CardTitle>
                <div className="h-4 w-4 rounded-full bg-yellow-500 border-2 border-gunmetal animate-wiggle"></div>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-black text-gunmetal">{stats.maintenance}</div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Vehicle Type Stats */}
        {/* <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div  whileHover={bounceVariants.hover}>
            <Card className="border-4 border-gunmetal shadow-brutal bg-blue-200 hover:bg-blue-300 transition-colors">
              <CardContent className="flex items-center justify-between p-6">
                <div className="flex items-center gap-3">
                  <Car className="h-8 w-8 text-gunmetal" />
                  <span className="font-black text-gunmetal text-lg">CARS</span>
                </div>
                <Badge className="bg-gunmetal text-ivory border-2 border-gunmetal text-xl font-black px-3 py-1">
                  {stats.byType.car}
                </Badge>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div  whileHover={bounceVariants.hover}>
            <Card className="border-4 border-gunmetal shadow-brutal bg-green-200 hover:bg-green-300 transition-colors">
              <CardContent className="flex items-center justify-between p-6">
                <div className="flex items-center gap-3">
                  <Bike className="h-8 w-8 text-gunmetal" />
                  <span className="font-black text-gunmetal text-lg">BIKES</span>
                </div>
                <Badge className="bg-gunmetal text-ivory border-2 border-gunmetal text-xl font-black px-3 py-1">
                  {stats.byType.bike}
                </Badge>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div  whileHover={bounceVariants.hover}>
            <Card className="border-4 border-gunmetal shadow-brutal bg-purple-200 hover:bg-purple-300 transition-colors">
              <CardContent className="flex items-center justify-between p-6">
                <div className="flex items-center gap-3">
                  <Zap className="h-8 w-8 text-gunmetal" />
                  <span className="font-black text-gunmetal text-lg">EV</span>
                </div>
                <Badge className="bg-gunmetal text-ivory border-2 border-gunmetal text-xl font-black px-3 py-1">
                  {stats.byType.ev}
                </Badge>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div  whileHover={bounceVariants.hover}>
            <Card className="border-4 border-gunmetal shadow-brutal bg-orange-200 hover:bg-orange-300 transition-colors">
              <CardContent className="flex items-center justify-between p-6">
                <div className="flex items-center gap-3">
                  <Accessibility className="h-8 w-8 text-gunmetal" />
                  <span className="font-black text-gunmetal text-lg">ACCESS</span>
                </div>
                <Badge className="bg-gunmetal text-ivory border-2 border-gunmetal text-xl font-black px-3 py-1">
                  {stats.byType.handicap}
                </Badge>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div> */}

        {/* Main Content Tabs */}
        <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }}>
          <Tabs defaultValue="operations" className="space-y-8">
            <TabsList className="grid w-full grid-cols-4 bg-timberwolf border-4 border-gunmetal shadow-brutal p-2 h-auto">
              <TabsTrigger
                value="operations"
                className="flex items-center gap-2 font-black text-gunmetal data-[state=active]:bg-blush data-[state=active]:text-ivory border-2 border-transparent data-[state=active]:border-gunmetal py-3 px-4 transition-all hover:scale-105"
              >
                <Plus className="h-5 w-5" />
                OPERATIONS
              </TabsTrigger>
              <TabsTrigger
                value="sessions"
                className="flex items-center gap-2 font-black text-gunmetal data-[state=active]:bg-blush data-[state=active]:text-ivory border-2 border-transparent data-[state=active]:border-gunmetal py-3 px-4 transition-all hover:scale-105"
              >
                <Clock className="h-5 w-5" />
                SESSIONS
              </TabsTrigger>
              <TabsTrigger
                value="slots"
                className="flex items-center gap-2 font-black text-gunmetal data-[state=active]:bg-blush data-[state=active]:text-ivory border-2 border-transparent data-[state=active]:border-gunmetal py-3 px-4 transition-all hover:scale-105"
              >
                <Settings className="h-5 w-5" />
                SLOTS
              </TabsTrigger>
              <TabsTrigger
                value="reports"
                className="flex items-center gap-2 font-black text-gunmetal data-[state=active]:bg-blush data-[state=active]:text-ivory border-2 border-transparent data-[state=active]:border-gunmetal py-3 px-4 transition-all hover:scale-105"
              >
                <BarChart3 className="h-5 w-5" />
                REPORTS
              </TabsTrigger>
            </TabsList>

            <AnimatePresence mode="wait">
              <TabsContent value="operations" className="space-y-6">
                <motion.div
                  className="grid grid-cols-1 lg:grid-cols-2 gap-8"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                >
                  <VehicleEntry />

                  <Card className="bg-ivory border-4 border-gunmetal shadow-brutal-lg">
                    <CardHeader>
                      <CardTitle className="text-2xl font-black text-gunmetal flex items-center gap-2">
                        🔍 QUICK SEARCH
                      </CardTitle>
                      <CardDescription className="font-bold text-gunmetal/70">
                        Find vehicles by number plate like a detective! 🕵️
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="flex gap-3">
                        <div className="relative flex-1">
                          <Search className="absolute left-4 top-4 h-5 w-5 text-gunmetal/50" />
                          <Input
                            placeholder="Enter number plate..."
                            value={searchPlate}
                            onChange={(e) => setSearchPlate(e.target.value)}
                            className="pl-12 border-4 border-gunmetal shadow-brutal font-bold text-gunmetal placeholder:text-gunmetal/50 bg-ivory focus:bg-sage transition-colors h-14 text-lg"
                          />
                        </div>
                        <Select value={filterType} onValueChange={setFilterType}>
                          <SelectTrigger className="w-40 border-4 border-gunmetal shadow-brutal font-black text-gunmetal bg-timberwolf h-14">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="border-4 border-gunmetal shadow-brutal bg-yellow-200">
                            <SelectItem value="all" className="font-bold">
                              All Types
                            </SelectItem>
                            <SelectItem value="car" className="font-bold">
                              Car
                            </SelectItem>
                            <SelectItem value="bike" className="font-bold">
                              Bike
                            </SelectItem>
                            <SelectItem value="ev" className="font-bold">
                              EV
                            </SelectItem>
                            <SelectItem value="handicap" className="font-bold">
                              Accessible
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {filteredSessions.length > 0 && (
                        <motion.div
                          className="space-y-3 max-h-80 overflow-y-auto"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.2 }}
                        >
                          {filteredSessions.map((session, index) => {
                            const slot = slots.find((s) => s.id === session.slotId)
                            return (
                              <motion.div
                                key={session.id}
                                className="flex items-center justify-between p-4 bg-sage border-4 border-gunmetal shadow-brutal hover:shadow-brutal-lg transition-all hover:-translate-y-1"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ scale: 1.02 }}
                              >
                                <div>
                                  <p className="font-black text-gunmetal text-lg">{session.vehicleNumberPlate}</p>
                                  <p className="font-bold text-gunmetal/70">
                                    📍 {slot?.location} • {session.vehicleType.toUpperCase()}
                                  </p>
                                </div>
                                <Badge className="bg-blush text-ivory border-2 border-gunmetal font-black">
                                  {new Date(session.entryTime).toLocaleTimeString()}
                                </Badge>
                              </motion.div>
                            )
                          })}
                        </motion.div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              </TabsContent>

              <TabsContent value="sessions">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <ActiveSessions />
                </motion.div>
              </TabsContent>

              <TabsContent value="slots">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <SlotManagement />
                </motion.div>
              </TabsContent>

              <TabsContent value="reports">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <BillingReports />
                </motion.div>
              </TabsContent>
            </AnimatePresence>
          </Tabs>
        </motion.div>
      </div>
    </div>
  )
}

export default function Dashboard() {
  return (
    <ParkingProvider>
      <DashboardContent />
    </ParkingProvider>
  )
}
