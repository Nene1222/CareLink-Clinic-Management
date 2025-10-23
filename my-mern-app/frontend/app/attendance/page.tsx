"use client"

import type React from "react"

import { useState } from "react"
import { Header } from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Camera, CheckCircle, XCircle, Clock, FileText, MapPin } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

const attendanceData = [
  {
    id: 1,
    name: "Dr. Sarah Johnson",
    role: "Doctor",
    checkIn: "08:45 AM",
    checkOut: "-",
    status: "present",
    photo: true,
    room: "Room 101",
    shift: "08:00 AM - 05:00 PM",
  },
  {
    id: 2,
    name: "Nurse Emily Davis",
    role: "Nurse",
    checkIn: "08:30 AM",
    checkOut: "05:15 PM",
    status: "present",
    photo: true,
    room: "Ward A",
    shift: "08:00 AM - 05:00 PM",
  },
  {
    id: 3,
    name: "Dr. Michael Chen",
    role: "Doctor",
    checkIn: "09:15 AM",
    checkOut: "-",
    status: "late",
    photo: true,
    room: "Room 102",
    shift: "08:00 AM - 05:00 PM",
  },
  {
    id: 4,
    name: "Pharmacist John Smith",
    role: "Pharmacist",
    checkIn: "-",
    checkOut: "-",
    status: "absent",
    photo: false,
    room: "Pharmacy",
    shift: "08:00 AM - 05:00 PM",
  },
  {
    id: 5,
    name: "Receptionist Lisa Brown",
    role: "Receptionist",
    checkIn: "08:00 AM",
    checkOut: "-",
    status: "present",
    photo: true,
    room: "Reception",
    shift: "08:00 AM - 05:00 PM",
  },
  {
    id: 6,
    name: "Nurse Robert Wilson",
    role: "Nurse",
    checkIn: "-",
    checkOut: "-",
    status: "approved",
    photo: false,
    room: "Ward B",
    shift: "08:00 AM - 05:00 PM",
  },
]

const getStatusStyle = (status: string) => {
  switch (status) {
    case "present":
      return "bg-green-100 text-green-700 border-green-300"
    case "absent":
      return "bg-red-100 text-red-700 border-red-300"
    case "late":
      return "bg-yellow-100 text-yellow-700 border-yellow-300"
    case "approved":
      return "bg-blue-100 text-blue-700 border-blue-300"
    default:
      return "bg-gray-100 text-gray-700 border-gray-300"
  }
}

const getStatusLabel = (status: string) => {
  switch (status) {
    case "present":
      return "Present"
    case "absent":
      return "Absent"
    case "late":
      return "Late"
    case "approved":
      return "Approved Leave"
    default:
      return status
  }
}

export default function AttendancePage() {
  const [isPermissionDialogOpen, setIsPermissionDialogOpen] = useState(false)
  const [permissionForm, setPermissionForm] = useState({
    name: "",
    role: "",
    startDate: "",
    endDate: "",
    reason: "",
  })

  const handlePermissionSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Permission request submitted:", permissionForm)
    setIsPermissionDialogOpen(false)
    // Reset form
    setPermissionForm({
      name: "",
      role: "",
      startDate: "",
      endDate: "",
      reason: "",
    })
  }

  const presentCount = attendanceData.filter((r) => r.status === "present").length
  const absentCount = attendanceData.filter((r) => r.status === "absent").length
  const lateCount = attendanceData.filter((r) => r.status === "late").length
  const approvedCount = attendanceData.filter((r) => r.status === "approved").length

  return (
    <div className="flex-1 overflow-auto">
      <Header title="Attendance" subtitle="Track staff check-in and check-out with photo verification" />
      <div className="p-6 space-y-6">
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Present</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{presentCount}</div>
              <p className="text-xs text-muted-foreground">Currently working</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Late</CardTitle>
              <Clock className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{lateCount}</div>
              <p className="text-xs text-muted-foreground">Arrived late</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Absent</CardTitle>
              <XCircle className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{absentCount}</div>
              <p className="text-xs text-muted-foreground">Not present</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Approved Leave</CardTitle>
              <FileText className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{approvedCount}</div>
              <p className="text-xs text-muted-foreground">On approved leave</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Today's Attendance</CardTitle>
            <div className="flex gap-2">
              <Dialog open={isPermissionDialogOpen} onOpenChange={setIsPermissionDialogOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 bg-transparent">
                    <FileText className="h-4 w-4 mr-2" />
                    Ask Permission
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[500px]">
                  <DialogHeader>
                    <DialogTitle>Request Absence Permission</DialogTitle>
                    <DialogDescription>
                      Submit a request to be absent from work. Your request will be reviewed by the admin.
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handlePermissionSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        placeholder="Enter your full name"
                        value={permissionForm.name}
                        onChange={(e) => setPermissionForm({ ...permissionForm, name: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="role">Role</Label>
                      <Input
                        id="role"
                        placeholder="Enter your role"
                        value={permissionForm.role}
                        onChange={(e) => setPermissionForm({ ...permissionForm, role: e.target.value })}
                        required
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="startDate">Start Date</Label>
                        <Input
                          id="startDate"
                          type="date"
                          value={permissionForm.startDate}
                          onChange={(e) => setPermissionForm({ ...permissionForm, startDate: e.target.value })}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="endDate">End Date</Label>
                        <Input
                          id="endDate"
                          type="date"
                          value={permissionForm.endDate}
                          onChange={(e) => setPermissionForm({ ...permissionForm, endDate: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="reason">Reason for Absence</Label>
                      <Textarea
                        id="reason"
                        placeholder="Please provide a reason for your absence request"
                        value={permissionForm.reason}
                        onChange={(e) => setPermissionForm({ ...permissionForm, reason: e.target.value })}
                        rows={4}
                        required
                      />
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button type="button" variant="outline" onClick={() => setIsPermissionDialogOpen(false)}>
                        Cancel
                      </Button>
                      <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90">
                        Submit Request
                      </Button>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Camera className="h-4 w-4 mr-2" />
                Mark Attendance
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Staff Member</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Role</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Room</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Shift</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Check-In</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Check-Out</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Photo</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {attendanceData.map((record) => (
                    <tr key={record.id} className="border-b hover:bg-muted/50">
                      <td className="py-3 px-4">
                        <div className="font-medium">{record.name}</div>
                      </td>
                      <td className="py-3 px-4 text-muted-foreground">{record.role}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          <span className="text-sm">{record.room}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">{record.shift}</td>
                      <td className="py-3 px-4">{record.checkIn}</td>
                      <td className="py-3 px-4">{record.checkOut}</td>
                      <td className="py-3 px-4">
                        {record.photo ? (
                          <Camera className="h-4 w-4 text-green-600" />
                        ) : (
                          <span className="text-muted-foreground">-</span>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        <Badge className={`${getStatusStyle(record.status)} border`}>
                          {getStatusLabel(record.status)}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Status Legend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="text-sm text-muted-foreground">Present - On time and working</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                <span className="text-sm text-muted-foreground">Late - Arrived after scheduled time</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <span className="text-sm text-muted-foreground">Absent - Not present without permission</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <span className="text-sm text-muted-foreground">Approved Leave - Pre-approved absence</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
