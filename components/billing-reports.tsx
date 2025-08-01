"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BarChart3, IndianRupee, Clock, TrendingUp, Calendar, Download, Sparkles, Zap } from "lucide-react"
import { useParkingContext } from "@/components/parking-context"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15,
    },
  },
}

export function BillingReports() {
  const { sessions, getSessionsByDateRange, getTotalRevenue } = useParkingContext()
  const [startDate, setStartDate] = useState(new Date().toISOString().split("T")[0])
  const [endDate, setEndDate] = useState(new Date().toISOString().split("T")[0])

  const completedSessions = sessions.filter((s) => s.status === "completed")
  const filteredSessions = getSessionsByDateRange(startDate, endDate).filter((s) => s.status === "completed")

  const analytics = useMemo(() => {
    const totalRevenue = filteredSessions.reduce((sum, session) => sum + (session.billingAmount || 0), 0)
    const hourlyRevenue = filteredSessions
      .filter((s) => s.billingType === "hourly")
      .reduce((sum, session) => sum + (session.billingAmount || 0), 0)
    const dayPassRevenue = filteredSessions
      .filter((s) => s.billingType === "daypass")
      .reduce((sum, session) => sum + (session.billingAmount || 0), 0)

    const avgDuration =
      filteredSessions.length > 0
        ? filteredSessions.reduce((sum, session) => sum + (session.duration || 0), 0) / filteredSessions.length
        : 0

    const vehicleTypeStats = {
      car: filteredSessions.filter((s) => s.vehicleType === "car").length,
      bike: filteredSessions.filter((s) => s.vehicleType === "bike").length,
      ev: filteredSessions.filter((s) => s.vehicleType === "ev").length,
      handicap: filteredSessions.filter((s) => s.vehicleType === "handicap").length,
    }

    const hourlyStats = Array.from({ length: 24 }, (_, hour) => {
      const sessionsInHour = filteredSessions.filter((session) => {
        const entryHour = new Date(session.entryTime).getHours()
        return entryHour === hour
      })
      return {
        hour,
        count: sessionsInHour.length,
        revenue: sessionsInHour.reduce((sum, session) => sum + (session.billingAmount || 0), 0),
      }
    })

    const peakHour = hourlyStats.reduce((max, current) => (current.count > max.count ? current : max), hourlyStats[0])

    return {
      totalRevenue,
      hourlyRevenue,
      dayPassRevenue,
      avgDuration,
      vehicleTypeStats,
      hourlyStats,
      peakHour,
      totalSessions: filteredSessions.length,
    }
  }, [filteredSessions])

  const formatCurrency = (amount: number) => `₹${amount.toLocaleString()}`
  const formatDuration = (hours: number) => `${Math.floor(hours)}h ${Math.floor((hours % 1) * 60)}m`

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      <Card className="bg-ivory border-4 border-gunmetal shadow-brutal-lg">
        <CardHeader>
          <CardTitle className="text-2xl font-black text-gunmetal flex items-center gap-3">
            <motion.div
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            >
              <BarChart3 className="h-8 w-8 text-blush" />
            </motion.div>
            📊 BILLING REPORTS & ANALYTICS
            <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}>
              <Sparkles className="h-6 w-6 text-blush" />
            </motion.div>
          </CardTitle>
          <CardDescription className="font-bold text-gunmetal/70 text-lg">
            Revenue tracking and operational insights that'll blow your mind! 🤯💰
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 mb-8">
            <div className="space-y-3">
              <Label htmlFor="startDate" className="font-black text-gunmetal uppercase tracking-wide">
                📅 Start Date
              </Label>
              <Input
                id="startDate"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="border-4 border-gunmetal shadow-brutal font-bold text-gunmetal bg-ivory focus:bg-sage transition-colors h-12"
              />
            </div>
            <div className="space-y-3">
              <Label htmlFor="endDate" className="font-black text-gunmetal uppercase tracking-wide">
                📅 End Date
              </Label>
              <Input
                id="endDate"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="border-4 border-gunmetal shadow-brutal font-bold text-gunmetal bg-ivory focus:bg-sage transition-colors h-12"
              />
            </div>
            <div className="flex items-end">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="flex items-center gap-2 bg-blush hover:bg-blush/90 text-ivory border-4 border-gunmetal shadow-brutal font-black h-12">
                  <Download className="h-5 w-5" />📥 EXPORT DATA
                </Button>
              </motion.div>
            </div>
          </div>

          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3 bg-timberwolf border-4 border-gunmetal shadow-brutal p-2 h-auto">
              <TabsTrigger
                value="overview"
                className="font-black text-gunmetal data-[state=active]:bg-blush data-[state=active]:text-ivory border-2 border-transparent data-[state=active]:border-gunmetal py-3 px-4 transition-all hover:scale-105"
              >
                📊 OVERVIEW
              </TabsTrigger>
              <TabsTrigger
                value="revenue"
                className="font-black text-gunmetal data-[state=active]:bg-blush data-[state=active]:text-ivory border-2 border-transparent data-[state=active]:border-gunmetal py-3 px-4 transition-all hover:scale-105"
              >
                💰 REVENUE
              </TabsTrigger>
              <TabsTrigger
                value="utilization"
                className="font-black text-gunmetal data-[state=active]:bg-blush data-[state=active]:text-ivory border-2 border-transparent data-[state=active]:border-gunmetal py-3 px-4 transition-all hover:scale-105"
              >
                📈 UTILIZATION
              </TabsTrigger>
            </TabsList>

            <AnimatePresence mode="wait">
              <TabsContent value="overview" className="space-y-8">
                <motion.div
                  className="grid grid-cols-1 md:grid-cols-4 gap-6"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <motion.div >
                    <Card className="bg-green-200 border-4 border-gunmetal shadow-brutal-lg hover:shadow-brutal-xl transition-all hover:-translate-y-1">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-black text-gunmetal text-sm uppercase tracking-wide">💰 Total Revenue</p>
                            <p className="text-3xl font-black text-gunmetal">
                              {formatCurrency(analytics.totalRevenue)}
                            </p>
                          </div>
                          <motion.div
                            animate={{ rotate: 360 }}
                            // transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                          >
                            <IndianRupee className="h-10 w-10 text-gunmetal" />
                          </motion.div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>

                  <motion.div >
                    <Card className="bg-blue-200 border-4 border-gunmetal shadow-brutal-lg hover:shadow-brutal-xl transition-all hover:-translate-y-1">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-black text-gunmetal text-sm uppercase tracking-wide">
                              📊 Total Sessions
                            </p>
                            <p className="text-3xl font-black text-gunmetal">{analytics.totalSessions}</p>
                          </div>
                          <Calendar className="h-10 w-10 text-gunmetal" />
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>

                  <motion.div>
                    <Card className="bg-purple-200 border-4 border-gunmetal shadow-brutal-lg hover:shadow-brutal-xl transition-all hover:-translate-y-1">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-black text-gunmetal text-sm uppercase tracking-wide">⏱️ Avg Duration</p>
                            <p className="text-3xl font-black text-gunmetal">{formatDuration(analytics.avgDuration)}</p>
                          </div>
                          <Clock className="h-10 w-10 text-gunmetal" />
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>

                  <motion.div >
                    <Card className="bg-orange-200 border-4 border-gunmetal shadow-brutal-lg hover:shadow-brutal-xl transition-all hover:-translate-y-1">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-black text-gunmetal text-sm uppercase tracking-wide">🔥 Peak Hour</p>
                            <p className="text-3xl font-black text-gunmetal">{analytics.peakHour.hour}:00</p>
                          </div>
                          <TrendingUp className="h-10 w-10 text-gunmetal" />
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <Card className="bg-ivory border-4 border-gunmetal shadow-brutal-lg">
                      <CardHeader>
                        <CardTitle className="font-black text-gunmetal text-xl flex items-center gap-2">
                          💸 REVENUE BREAKDOWN
                          <Zap className="h-5 w-5 text-blush" />
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-6">
                          <div className="flex items-center justify-between p-4 bg-timberwolf border-4 border-gunmetal shadow-brutal">
                            <span className="font-black text-gunmetal">⏰ Hourly Parking</span>
                            <div className="flex items-center gap-3">
                              <Badge className="bg-blush text-ivory border-2 border-gunmetal font-black px-3 py-1">
                                {formatCurrency(analytics.hourlyRevenue)}
                              </Badge>
                              <span className="font-bold text-gunmetal">
                                ({Math.round((analytics.hourlyRevenue / analytics.totalRevenue) * 100)}%)
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between p-4 bg-sage border-4 border-gunmetal shadow-brutal">
                            <span className="font-black text-gunmetal">🎫 Day Pass</span>
                            <div className="flex items-center gap-3">
                              <Badge className="bg-blush text-ivory border-2 border-gunmetal font-black px-3 py-1">
                                {formatCurrency(analytics.dayPassRevenue)}
                              </Badge>
                              <span className="font-bold text-gunmetal">
                                ({Math.round((analytics.dayPassRevenue / analytics.totalRevenue) * 100)}%)
                              </span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <Card className="bg-ivory border-4 border-gunmetal shadow-brutal-lg">
                      <CardHeader>
                        <CardTitle className="font-black text-gunmetal text-xl flex items-center gap-2">
                          🚗 VEHICLE DISTRIBUTION
                          <Sparkles className="h-5 w-5 text-blush" />
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {[
                            { type: "car", emoji: "🚗", label: "Cars", count: analytics.vehicleTypeStats.car },
                            { type: "bike", emoji: "🏍️", label: "Bikes", count: analytics.vehicleTypeStats.bike },
                            {
                              type: "ev",
                              emoji: "⚡",
                              label: "Electric Vehicles",
                              count: analytics.vehicleTypeStats.ev,
                            },
                            {
                              type: "handicap",
                              emoji: "♿",
                              label: "Accessible",
                              count: analytics.vehicleTypeStats.handicap,
                            },
                          ].map((vehicle, index) => (
                            <motion.div
                              key={vehicle.type}
                              className="flex items-center justify-between p-3 bg-timberwolf border-4 border-gunmetal shadow-brutal hover:shadow-brutal-lg transition-all hover:-translate-y-1"
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.5 + index * 0.1 }}
                              whileHover={{ scale: 1.02 }}
                            >
                              <div className="flex items-center gap-3">
                                <span className="text-2xl">{vehicle.emoji}</span>
                                <span className="font-black text-gunmetal">{vehicle.label}</span>
                              </div>
                              <Badge className="bg-gunmetal text-ivory border-2 border-gunmetal font-black text-lg px-3 py-1">
                                {vehicle.count}
                              </Badge>
                            </motion.div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </div>
              </TabsContent>

              <TabsContent value="revenue" className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="bg-ivory border-4 border-gunmetal shadow-brutal-lg">
                    <CardHeader>
                      <CardTitle className="font-black text-gunmetal text-xl flex items-center gap-2">
                        💰 RECENT TRANSACTIONS
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                        >
                          <IndianRupee className="h-6 w-6 text-blush" />
                        </motion.div>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="border-4 border-gunmetal shadow-brutal bg-ivory overflow-hidden">
                        <Table>
                          <TableHeader>
                            <TableRow className="bg-timberwolf border-b-4 border-gunmetal">
                              <TableHead className="font-black text-gunmetal py-4">🚗 VEHICLE</TableHead>
                              <TableHead className="font-black text-gunmetal py-4">🏷️ TYPE</TableHead>
                              <TableHead className="font-black text-gunmetal py-4">⏱️ DURATION</TableHead>
                              <TableHead className="font-black text-gunmetal py-4">💳 BILLING</TableHead>
                              <TableHead className="font-black text-gunmetal py-4">💰 AMOUNT</TableHead>
                              <TableHead className="font-black text-gunmetal py-4">📅 DATE</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {filteredSessions.slice(0, 10).map((session, index) => (
                              <motion.tr
                                key={session.id}
                                className="border-b-2 border-gunmetal hover:bg-sage transition-colors"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ scale: 1.01 }}
                              >
                                <TableCell className="font-black text-gunmetal py-4">
                                  {session.vehicleNumberPlate}
                                </TableCell>
                                <TableCell className="capitalize font-bold text-gunmetal py-4">
                                  {session.vehicleType}
                                </TableCell>
                                <TableCell className="font-bold text-gunmetal py-4">
                                  {formatDuration(session.duration || 0)}
                                </TableCell>
                                <TableCell className="py-4">
                                  <Badge
                                    className={`font-black border-2 border-gunmetal ${session.billingType === "daypass" ? "bg-blush text-ivory" : "bg-timberwolf text-gunmetal"}`}
                                  >
                                    {session.billingType === "daypass" ? "🎫 DAY PASS" : "⏰ HOURLY"}
                                  </Badge>
                                </TableCell>
                                <TableCell className="font-black text-gunmetal text-lg py-4">
                                  {formatCurrency(session.billingAmount || 0)}
                                </TableCell>
                                <TableCell className="font-bold text-gunmetal py-4">
                                  {new Date(session.entryTime).toLocaleDateString()}
                                </TableCell>
                              </motion.tr>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </TabsContent>

              <TabsContent value="utilization" className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="bg-ivory border-4 border-gunmetal shadow-brutal-lg">
                    <CardHeader>
                      <CardTitle className="font-black text-gunmetal text-xl flex items-center gap-2">
                        📈 HOURLY UTILIZATION
                        <TrendingUp className="h-6 w-6 text-blush" />
                      </CardTitle>
                      <CardDescription className="font-bold text-gunmetal/70">
                        Peak hours and slot usage patterns - data that rocks! 🎸
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-6 gap-3">
                        {analytics.hourlyStats.map((stat, index) => (
                          <motion.div
                            key={stat.hour}
                            className="text-center p-4 border-4 border-gunmetal shadow-brutal bg-timberwolf hover:bg-sage transition-colors"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                            whileHover={{ scale: 1.05, rotate: 2 }}
                          >
                            <div className="font-black text-gunmetal text-lg">{stat.hour}:00</div>
                            <div className="font-bold text-gunmetal/70 text-sm">{stat.count} sessions</div>
                            <div className="font-bold text-blush text-sm">{formatCurrency(stat.revenue)}</div>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </TabsContent>
            </AnimatePresence>
          </Tabs>
        </CardContent>
      </Card>
    </motion.div>
  )
}
