"use client";

import { useLocation, useNavigate, Link } from "react-router-dom";
import { cn } from "../lib/utils";
import { useState } from "react";
import {
  LayoutDashboard,
  Calendar,
  Package,
  Users,
  ClipboardList,
  FileText,
  DollarSign,
  Settings,
  Activity,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./ui/alert-dialog";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Attendance", href: "/attendance", icon: ClipboardList },
  { name: "Schedule", href: "/schedule", icon: Calendar },
  { name: "Inventory", href: "/inventory", icon: Package },
  { name: "Patients", href: "/patients", icon: Users },
  { name: "Medical Records", href: "/records", icon: FileText },
  { name: "Payments", href: "/payments", icon: DollarSign },
  { name: "Reports", href: "/reports", icon: Activity },
  { name: "Settings", href: "/settings", icon: Settings },
];

export default function TopNav() {
  const location = useLocation();
  const pathname = location.pathname;
  const navigate = useNavigate();
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Hide TopNav on auth pages
  const hideOn = ["/login", "/register"];
  if (pathname && hideOn.includes(pathname)) return null;

  const handleLogout = () => {
    localStorage.clear();
    sessionStorage.clear();
    navigate("/login");
  };

  return (
    <header className="w-full sticky top-0 z-50">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-300 to-indigo-600 text-white rounded-b-2xl shadow-lg">
        {/* Left: Logo */}
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-2">
            <img
              src="/images/carelink-logo.png"
              alt="CareLink Logo"
              width={120}
              height={40}
              className="object-contain"
            />
          </Link>
        </div>

        {/* Center: Navigation (icons only for minimal look) */}
        <nav className="hidden md:flex items-center gap-2">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={cn(
                  "flex flex-col items-center justify-center p-2 rounded-lg transition-all duration-200",
                  isActive
                    ? "bg-white/20 text-white"
                    : "text-white/70 hover:bg-white/10 hover:text-white"
                )}
                title={item.name}
              >
                <item.icon className="h-5 w-5" />
              </Link>
            );
          })}
        </nav>

        {/* Right: User profile + logout */}
        <div className="flex items-center gap-4 relative">
          {/* Hamburger for mobile */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-white hover:text-gray-200"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>

          {/* Desktop profile */}
          <div className="hidden sm:flex items-center gap-2 cursor-pointer group relative">
            <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center text-blue-600 font-bold">
              AD
            </div>
            <div className="flex flex-col text-right">
              <p className="text-sm font-medium">Admin User</p>
              <p className="text-xs opacity-80">admin@clinic.com</p>
            </div>

            {/* Dropdown on hover */}
            <div className="absolute right-0 top-12 hidden group-hover:flex flex-col bg-white text-gray-800 rounded-lg shadow-lg w-40 py-2">
              <Link to="/profile" className="px-4 py-2 hover:bg-gray-100">
                Profile
              </Link>
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-red-600 hover:bg-gray-100 text-left w-full"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-blue-400/90 backdrop-blur-sm text-white">
          <nav className="flex flex-col p-2 space-y-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setMenuOpen(false)}
                className={cn(
                  "flex items-center gap-2 rounded-lg px-3 py-2 transition-colors",
                  pathname === item.href
                    ? "bg-white/20 text-white"
                    : "text-white/70 hover:bg-white/10 hover:text-white"
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </Link>
            ))}
            <button
              onClick={() => {
                setShowLogoutDialog(true);
                setMenuOpen(false);
              }}
              className="flex items-center gap-2 px-3 py-2 text-red-400 hover:bg-white/10 rounded-lg"
            >
              <LogOut className="h-5 w-5" />
              Logout
            </button>
          </nav>
        </div>
      )}

      {/* Logout Dialog */}
      <AlertDialog open={showLogoutDialog} onOpenChange={setShowLogoutDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Logout</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to logout? You will need to log in again.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600"
            >
              Logout
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </header>
  );
}
