import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { Header } from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface DashboardConfig {
  title: string
  features: {
    title: string
    description: string
    link: string
  }[]
}

const dashboardConfigs: Record<string, DashboardConfig> = {
  doctor: {
    title: "Doctor Dashboard",
    features: [
      {
        title: "Medical Records",
        description: "Create and manage patient medical records",
        link: "/medical-records",
      },
      {
        title: "Prescriptions",
        description: "Write and manage prescriptions",
        link: "/prescriptions",
      },
      // Add more doctor-specific features
    ],
  },
  nurse: {
    title: "Nurse Dashboard",
    features: [
      {
        title: "Vitals",
        description: "Record and monitor patient vitals",
        link: "/vitals",
      },
      {
        title: "Nursing Notes",
        description: "Manage patient care notes",
        link: "/nursing-notes",
      },
      // Add more nurse-specific features
    ],
  },
  // Add configurations for other roles
}

export default function RoleDashboard() {
  const params = useParams()
  const role = params?.role as string
  const config = dashboardConfigs[role]

  if (!config) {
    return <div>Invalid role</div>
  }

  return (
    <div className="flex-1 overflow-auto">
      <Header 
        title={config.title} 
        subtitle={`Welcome back! Here's your ${role} workspace.`} 
      />
      
      <div className="p-6 space-y-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {config.features.map((feature) => (
            <Card key={feature.title}>
              <CardHeader>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}