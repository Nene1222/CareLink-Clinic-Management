"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const roles = [
  {
    id: "doctor",
    title: "Doctor",
    description: "Access medical records, create prescriptions, and manage patient care",
    icon: "/images/doctor-icon.svg",
  },
  {
    id: "nurse",
    title: "Nurse",
    description: "Update vitals, manage nursing notes, and assist patient care",
    icon: "/images/nurse-icon.svg",
  },
  {
    id: "pharmacist",
    title: "Pharmacist",
    description: "Manage medications, check drug interactions, and update inventory",
    icon: "/images/pharmacist-icon.svg",
  },
  {
    id: "receptionist",
    title: "Receptionist",
    description: "Handle appointments, payments, and patient registration",
    icon: "/images/receptionist-icon.svg",
  },
  {
    id: "patient",
    title: "Patient",
    description: "View medical records, schedule appointments, and manage payments",
    icon: "/images/patient-icon.svg",
  },
]

export default function RoleSelectPage() {
  const router = useRouter()
  const [selectedRole, setSelectedRole] = useState<string | null>(null)

  const handleRoleSelect = (roleId: string) => {
    setSelectedRole(roleId)
    localStorage.setItem("userRole", roleId)
    router.push(`/dashboard/${roleId}`)
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-[#5B6EF5] to-[#4A5FE8] p-6">
      <div className="w-full max-w-4xl">
        <Card className="shadow-xl bg-white/95 backdrop-blur-sm">
          <CardHeader className="space-y-3 text-center px-8 pt-8">
            <div className="flex justify-center mb-2">
              <div className="w-28 h-28 relative">
                <Image
                  src="/images/carelink-logo.png"
                  alt="CareLink Logo"
                  fill
                  className="object-contain drop-shadow-md"
                  priority
                />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold text-slate-800">
              Select Your Role
            </CardTitle>
          </CardHeader>

          <CardContent className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {roles.map((role) => (
                <button
                  key={role.id}
                  onClick={() => handleRoleSelect(role.id)}
                  className={`p-6 rounded-xl border-2 transition-all ${
                    selectedRole === role.id
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200 hover:border-blue-300 hover:bg-gray-50"
                  }`}
                >
                  <div className="w-16 h-16 mx-auto mb-4 relative">
                    <Image
                      src={role.icon}
                      alt={role.title}
                      fill
                      className="object-contain"
                    />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {role.title}
                  </h3>
                  <p className="text-sm text-gray-600">{role.description}</p>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}