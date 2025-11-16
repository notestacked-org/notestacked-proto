"use client"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { Moon, Sun, LogOut, User } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { ProfileDialog } from "./dialogs/profile-dialog"
import { useAppStore } from "@/lib/store"

interface ProfileMenuProps {
  theme: "light" | "dark"
  onThemeToggle: () => void
}

export function ProfileMenu({ theme, onThemeToggle }: ProfileMenuProps) {
  const [profileDialogOpen, setProfileDialogOpen] = useState(false)
  const router = useRouter()
  const { logout, currentUser } = useAppStore()

  const handleLogout = () => {
    logout()
    router.push("/auth/signin")
  }

  const initials = currentUser.name
    .split(" ")
    .map((n) => n.charAt(0))
    .join("")
    .toUpperCase()

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm" className="rounded-full w-8 h-8 p-0 bg-muted hover:bg-muted">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-semibold text-xs">
              {initials}
            </div>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <div className="px-2 py-1.5">
            <p className="text-sm font-semibold">{currentUser.name}</p>
            <p className="text-xs text-muted-foreground">{currentUser.email}</p>
          </div>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => setProfileDialogOpen(true)} className="cursor-pointer gap-2">
            <User className="h-4 w-4" />
            Profile Settings
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={onThemeToggle} className="cursor-pointer gap-2">
            {theme === "light" ? (
              <>
                <Moon className="h-4 w-4" />
                Dark Mode
              </>
            ) : (
              <>
                <Sun className="h-4 w-4" />
                Light Mode
              </>
            )}
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={handleLogout}
            className="cursor-pointer gap-2 text-destructive focus:text-destructive"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <ProfileDialog open={profileDialogOpen} onOpenChange={setProfileDialogOpen} />
    </>
  )
}
