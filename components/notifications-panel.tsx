"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Button } from "@/components/ui/button"
import { FiX, FiBell, FiUsers, FiFileText, FiTrendingUp } from "react-icons/fi"
import { formatDistanceToNow } from "date-fns"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { useAppStore } from "@/lib/store"
import type { JSX } from "react/jsx-runtime"

interface Notification {
  id: string
  type: "invitation" | "note" | "update" | "member"
  title: string
  description: string
  timestamp: string
  read: boolean
}

export function NotificationsPanel() {
  const { notifications, markNotificationAsRead, dismissNotification, acceptInvitation, rejectInvitation } =
    useAppStore()
  const [openPopover, setOpenPopover] = useState(false)

  const getNotificationIcon = (type: string): JSX.Element => {
    switch (type) {
      case "invitation":
        return <FiUsers className="h-4 w-4" />
      case "note":
        return <FiFileText className="h-4 w-4" />
      case "update":
      case "member":
        return <FiTrendingUp className="h-4 w-4" />
      default:
        return <FiBell className="h-4 w-4" />
    }
  }

  const getNotificationBgColor = (type: string, theme: "light" | "dark") => {
    if (theme === "dark") {
      switch (type) {
        case "invitation":
          return "bg-blue-950 border-blue-800"
        case "note":
          return "bg-purple-950 border-purple-800"
        case "update":
        case "member":
          return "bg-green-950 border-green-800"
        default:
          return "bg-background-secondary border-border"
      }
    } else {
      switch (type) {
        case "invitation":
          return "bg-blue-50 border-blue-200"
        case "note":
          return "bg-purple-50 border-purple-200"
        case "update":
        case "member":
          return "bg-green-50 border-green-200"
        default:
          return "bg-background-secondary border-border"
      }
    }
  }

  const getIconColor = (type: string) => {
    switch (type) {
      case "invitation":
        return "text-blue-600 dark:text-blue-400"
      case "note":
        return "text-purple-600 dark:text-purple-400"
      case "update":
      case "member":
        return "text-green-600 dark:text-green-400"
      default:
        return "text-muted-foreground"
    }
  }

  return (
    <Popover open={openPopover} onOpenChange={setOpenPopover}>
      <PopoverTrigger asChild>
        <button className="p-2 hover:bg-background-secondary rounded-lg transition-colors">
          <FiBell className="h-5 w-5" />
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-96 p-0" align="end">
        <Card className="border-0">
          {/* Header */}
          <div className="flex items-center gap-2 p-4 border-b border-border">
            <FiBell className="h-5 w-5 text-muted-foreground" />
            <h2 className="font-semibold text-foreground">Notifications</h2>
          </div>

          {/* Notifications List */}
          <ScrollArea className="h-[400px]">
            <div className="p-3 space-y-2">
              {notifications.length === 0 ? (
                <div className="flex items-center justify-center h-full py-8 text-muted-foreground">
                  <p>No notifications</p>
                </div>
              ) : (
                notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`p-3 rounded-lg border transition-all ${getNotificationBgColor(
                      notification.type,
                      "light",
                    )} dark:${getNotificationBgColor(notification.type, "dark")} group`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`mt-0.5 flex-shrink-0 ${getIconColor(notification.type)}`}>
                        {getNotificationIcon(notification.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="font-medium text-sm text-foreground">{notification.title}</h3>
                          {!notification.read && <div className="h-2 w-2 bg-blue-500 rounded-full flex-shrink-0" />}
                        </div>
                        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{notification.description}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {formatDistanceToNow(new Date(notification.timestamp), { addSuffix: true })}
                        </p>

                        {notification.type === "invitation" && (
                          <div className="flex items-center gap-2 mt-2">
                            <Button
                              size="sm"
                              variant="default"
                              className="h-7 px-2 text-xs"
                              onClick={() => {
                                acceptInvitation(notification.id)
                                markNotificationAsRead(notification.id)
                              }}
                            >
                              Confirm
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-7 px-2 text-xs bg-transparent"
                              onClick={() => {
                                rejectInvitation(notification.id)
                                markNotificationAsRead(notification.id)
                              }}
                            >
                              Cancel
                            </Button>
                          </div>
                        )}
                      </div>
                      <button
                        onClick={() => {
                          markNotificationAsRead(notification.id)
                          dismissNotification(notification.id)
                        }}
                        className="p-1 hover:bg-background rounded transition-colors opacity-0 group-hover:opacity-100 flex-shrink-0"
                      >
                        <FiX className="h-4 w-4 text-muted-foreground" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </ScrollArea>
        </Card>
      </PopoverContent>
    </Popover>
  )
}
