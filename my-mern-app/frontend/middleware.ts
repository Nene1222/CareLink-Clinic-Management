import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value
  const userRole = request.cookies.get("userRole")?.value

  // Public paths that don't require authentication
  const publicPaths = ["/login", "/register", "/"]
  if (publicPaths.includes(request.nextUrl.pathname)) {
    return NextResponse.next()
  }

  // Check if user is authenticated
  if (!token) {
    return NextResponse.redirect(new URL("/login", request.url))
  }

  // Role-based route protection
  const rolePaths = {
    doctor: ["/dashboard/doctor", "/medical-records", "/prescriptions"],
    nurse: ["/dashboard/nurse", "/vitals", "/nursing-notes"],
    pharmacist: ["/dashboard/pharmacist", "/inventory", "/drug-dispensing"],
    receptionist: ["/dashboard/receptionist", "/appointments", "/payments"],
    patient: ["/dashboard/patient", "/my-records", "/my-appointments"],
  }

  // Check if user has permission to access the route
  const path = request.nextUrl.pathname
  const allowedPaths = rolePaths[userRole as keyof typeof rolePaths] || []
  
  if (!allowedPaths.some(p => path.startsWith(p))) {
    return NextResponse.redirect(new URL("/role-select", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}