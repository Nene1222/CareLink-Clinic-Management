import { Header } from "../components/header"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import {
  Users,
  ClipboardCheck,
  Package,
  Stethoscope,
  FileText,
  DollarSign,
  TrendingUp,
  TrendingDown,
} from "lucide-react"

const stats = [
  {
    title: "Attendance Records",
    value: "532",
    change: "+5.2%",
    trend: "up",
    icon: ClipboardCheck,
  },
  {
    title: "Inventory Items",
    value: "248",
    change: "-2.1%",
    trend: "down",
    icon: Package,
  },
  {
    title: "Staff Management",
    value: "35",
    change: "+3.4%",
    trend: "up",
    icon: Users,
  },
  {
    title: "Medical Records",
    value: "1,042",
    change: "+7.8%",
    trend: "up",
    icon: FileText,
  },
  {
    title: "Inventory Sales",
    value: "$12,384",
    change: "+12.1%",
    trend: "up",
    icon: DollarSign,
  },
]

const recentActivity = [
  { patient: "John Doe", action: "Checked in successfully", time: "10 mins ago", type: "attendance" },
  { patient: "Sarah Smith", action: "Added new inventory item", time: "25 mins ago", type: "inventory" },
  { patient: "Mike Johnson", action: "Sold medication to patient", time: "1 hour ago", type: "sales" },
  { patient: "Emily Brown", action: "Updated medical record", time: "2 hours ago", type: "record" },
]

export default function DashboardPage() {
  return (
    <div className="flex-1 overflow-auto">
      <Header title="Dashboard" subtitle="Welcome back! Here's an overview of your system." />
      <div className="p-6 space-y-6">

        {/* Stats Section */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {stats.map((stat) => (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                <stat.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="flex items-center gap-1 text-xs">
                  {stat.trend === "up" ? (
                    <TrendingUp className="h-3 w-3 text-green-600" />
                  ) : (
                    <TrendingDown className="h-3 w-3 text-red-600" />
                  )}
                  <span className={stat.trend === "up" ? "text-green-600" : "text-red-600"}>{stat.change}</span>
                  <span className="text-muted-foreground">from last month</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Recent Activity + Quick Actions */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="h-2 w-2 rounded-full bg-primary mt-2" />
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium">{activity.patient}</p>
                      <p className="text-sm text-muted-foreground">{activity.action}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <button className="w-full text-left px-4 py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
                <div className="font-medium">Mark Attendance</div>
                <div className="text-sm opacity-90">Record staff check-in/out</div>
              </button>
              <button className="w-full text-left px-4 py-3 rounded-lg bg-accent text-accent-foreground hover:bg-accent/90 transition-colors">
                <div className="font-medium">Update Inventory</div>
                <div className="text-sm opacity-90">Add or edit stock items</div>
              </button>
              <button className="w-full text-left px-4 py-3 rounded-lg bg-secondary text-secondary-foreground hover:bg-secondary/90 transition-colors">
                <div className="font-medium">Manage Staff</div>
                <div className="text-sm opacity-90">View and edit staff profiles</div>
              </button>
              <button className="w-full text-left px-4 py-3 rounded-lg bg-muted text-foreground hover:bg-muted/80 transition-colors">
                <div className="font-medium">Access Medical Records</div>
                <div className="text-sm opacity-90">View or update patient data</div>
              </button>
              <button className="w-full text-left px-4 py-3 rounded-lg bg-green-600 text-white hover:bg-green-700 transition-colors">
                <div className="font-medium">Sell Inventory</div>
                <div className="text-sm opacity-90">Process item sales and receipts</div>
              </button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
