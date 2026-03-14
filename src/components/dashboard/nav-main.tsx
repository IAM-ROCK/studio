
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, ShieldAlert, Store, BarChart3, Settings } from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Waste Alerts', href: '/dashboard/alerts', icon: ShieldAlert },
  { name: 'Amazon Accounts', href: '/dashboard/accounts', icon: Store },
  { name: 'Analytics', href: '/dashboard/analytics', icon: BarChart3 },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
]

export function NavMain() {
  const pathname = usePathname()

  return (
    <nav className="space-y-1 px-2">
      {navItems.map((item) => {
        const isActive = pathname === item.href
        return (
          <Link
            key={item.name}
            href={item.href}
            className={cn(
              "group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors",
              isActive 
                ? "bg-primary text-primary-foreground" 
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <item.icon className={cn(
              "mr-3 h-5 w-5 flex-shrink-0",
              isActive ? "text-primary-foreground" : "text-muted-foreground group-hover:text-foreground"
            )} />
            {item.name}
          </Link>
        )
      })}
    </nav>
  )
}
