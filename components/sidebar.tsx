"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { FiPlus, FiChevronDown } from "react-icons/fi"
import { MdGroups } from "react-icons/md"
import { HiOutlineClock } from "react-icons/hi"
import { FileText as LuFileText } from "lucide-react"
import { WorkspaceDialog } from "./dialogs/workspace-dialog"
import { ManageMembersDialog } from "./dialogs/manage-members-dialog"
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogCancel,
  AlertDialogAction,
  AlertDialogFooter,
} from "@/components/ui/alert-dialog"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { useAppStore } from "@/lib/store"

interface SidebarProps {
  currentWorkspace: string
  onWorkspaceChange: (workspace: string) => void
}

const MOCK_WORKSPACES = [
  { id: 1, name: "Design Team", members: 8 },
  { id: 2, name: "Engineering", members: 12 },
  { id: 3, name: "Marketing", members: 5 },
  { id: 4, name: "Product", members: 6 },
]

const MOCK_MEMBERS = [
  { id: 1, name: "Yash Panwar", role: "Owner", avatar: "🎨" },
  { id: 2, name: "Trijal Kaushik", role: "Editor", avatar: "💼" },
  { id: 3, name: "Divyaman Joshi", role: "Viewer", avatar: "🚀" },
  { id: 4, name: "Adarsh Tiwari", role: "Editor", avatar: "✨" },
]

const MOCK_RECENT_NOTES = [
  { id: 1, title: "Q4 Design System", modified: "2 hours ago" },
  { id: 2, title: "Brand Guidelines", modified: "5 hours ago" },
  { id: 3, title: "Figma Shortcuts", modified: "1 day ago" },
  { id: 4, title: "Color Palette v2", modified: "2 days ago" },
]

export function Sidebar() {
  const { currentWorkspaceId, setCurrentWorkspace, workspaces, getRecentNotes } = useAppStore()

  const [showWorkspaceDialog, setShowWorkspaceDialog] = useState(false)
  const [showMembersDialog, setShowMembersDialog] = useState(false)

  const currentWorkspace = workspaces.find((ws) => ws.id === currentWorkspaceId)
  const recentNotes = currentWorkspace ? getRecentNotes(currentWorkspace.id, 4) : []
  const members = currentWorkspace?.members || []

  return (
    <>
      <div className="w-64 border-r border-border bg-sidebar text-sidebar-foreground flex flex-col">
        {/* Logo */}
        <div className="p-4 border-b border-sidebar-border">
          <div className="flex items-center gap-2 font-bold text-lg">
            <div className="w-8 h-8 bg-sidebar-primary rounded-lg flex items-center justify-center text-sidebar-primary-foreground">
              📝
            </div>
            <span>NotesTacked</span>
          </div>
        </div>

        {/* Workspace Dropdown */}
        <div className="p-4 border-b border-sidebar-border">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-between bg-sidebar-accent text-sidebar-accent-foreground hover:bg-sidebar-accent/80 border-sidebar-border"
              >
                <span className="truncate">{currentWorkspace?.name}</span>
                <FiChevronDown className="ml-2 h-4 w-4 flex-shrink-0" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56">
              <div className="px-2 py-1.5 text-sm font-semibold text-muted-foreground">Your Workspaces</div>
              {workspaces.map((workspace) => (
                <DropdownMenuItem
                  key={workspace.id}
                  onClick={() => setCurrentWorkspace(workspace.id)}
                  className="cursor-pointer"
                >
                  <div className="flex flex-col gap-1 w-full">
                    <span className={currentWorkspace?.id === workspace.id ? "font-semibold" : ""}>
                      {workspace.name}
                    </span>
                    <span className="text-xs text-muted-foreground">{workspace.members.length} members</span>
                  </div>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => setShowWorkspaceDialog(true)}
                className="cursor-pointer text-sidebar-primary gap-2"
              >
                <FiPlus className="h-4 w-4" />
                Create Workspace
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Sidebar Content */}
        <div className="flex-1 flex flex-col gap-4 overflow-hidden">
          {/* Members Section */}
          <div className="flex-1 flex flex-col px-4 py-3 overflow-hidden">
            <div className="flex items-center gap-2 text-sm font-semibold mb-3">
              <MdGroups className="h-4 w-4" />
              Members
            </div>
            <ScrollArea className="flex-1">
              <div className="space-y-2 pr-4">
                {members.map((member) => (
                  <div
                    key={member.id}
                    className="flex items-center justify-between p-2 hover:bg-sidebar-accent rounded group"
                  >
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <span className="text-lg flex-shrink-0">{member.avatar}</span>
                      <div className="min-w-0">
                        <div className="text-xs font-medium truncate">{member.name}</div>
                        <div className="text-xs text-muted-foreground">{member.role}</div>
                      </div>
                    </div>
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                      <MemberContextMenu member={member} workspace={currentWorkspace} />
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>

          {/* Recent Notes Section */}
          <div className="flex-1 flex flex-col px-4 py-3 overflow-hidden border-b border-sidebar-border">
            <div className="flex items-center gap-2 text-sm font-semibold mb-3">
              <HiOutlineClock className="h-4 w-4" />
              Recent Notes
            </div>
            <ScrollArea className="flex-1">
              <div className="space-y-2 pr-4">
                {recentNotes.map((note) => (
                  <div
                    key={note.id}
                    className="flex items-center gap-2 p-2 hover:bg-sidebar-accent rounded cursor-pointer transition-colors"
                  >
                    <LuFileText className="h-4 w-4 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-medium truncate">{note.title}</div>
                      <div className="text-xs text-muted-foreground">{note.modifiedDate}</div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
        </div>
      </div>

      <WorkspaceDialog open={showWorkspaceDialog} onOpenChange={setShowWorkspaceDialog} />
      <ManageMembersDialog open={showMembersDialog} onOpenChange={setShowMembersDialog} />
    </>
  )
}

function MemberContextMenu({ member, workspace }: { member: any; workspace: any }) {
  const [showRemoveConfirm, setShowRemoveConfirm] = useState(false)
  const [showPromoteConfirm, setShowPromoteConfirm] = useState(false)
  const [showRoleDialog, setShowRoleDialog] = useState(false)
  const [newRole, setNewRole] = useState(member.role)
  const { currentWorkspaceId, removeMember, updateMemberRole, promoteToOwner } = useAppStore()

  const handleRemoveMember = () => {
    removeMember(currentWorkspaceId, member.id)
    setShowRemoveConfirm(false)
  }

  const handleRoleChange = () => {
    updateMemberRole(currentWorkspaceId, member.id, newRole as "owner" | "admin" | "editor" | "viewer")
    setShowRoleDialog(false)
  }

  const handlePromoteToOwner = () => {
    promoteToOwner(currentWorkspaceId, member.id)
    setShowPromoteConfirm(false)
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
            <span className="text-lg">⋯</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => setShowRoleDialog(true)} className="cursor-pointer">
            Change Role
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setShowPromoteConfirm(true)} className="cursor-pointer">
            Promote to Owner
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => setShowRemoveConfirm(true)}
            className="cursor-pointer text-destructive focus:text-destructive"
          >
            Remove Member
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <AlertDialog open={showRemoveConfirm} onOpenChange={setShowRemoveConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remove Member?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to remove {member.name} from the workspace? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleRemoveMember}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Remove
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={showPromoteConfirm} onOpenChange={setShowPromoteConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Promote to Owner?</AlertDialogTitle>
            <AlertDialogDescription>
              Promote {member.name} to Owner? The current owner will be demoted to Admin.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handlePromoteToOwner} className="bg-blue-600 hover:bg-blue-700">
              Promote
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Dialog open={showRoleDialog} onOpenChange={setShowRoleDialog}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Change Role</DialogTitle>
            <DialogDescription>Change the role for {member.name}</DialogDescription>
          </DialogHeader>

          <Select value={newRole} onValueChange={setNewRole}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="viewer">Viewer - Can only view</SelectItem>
              <SelectItem value="editor">Editor - Can edit notes</SelectItem>
              <SelectItem value="admin">Admin - Full access</SelectItem>
              <SelectItem value="owner">Owner - Workspace owner</SelectItem>
            </SelectContent>
          </Select>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRoleDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleRoleChange}>Update Role</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
