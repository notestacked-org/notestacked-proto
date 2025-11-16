import { create } from "zustand"
import { persist } from "zustand/middleware"

// Types
export interface Member {
  id: string
  name: string
  email: string
  role: "owner" | "admin" | "editor" | "viewer"
  avatar: string
  joinedDate: string
}

export interface Note {
  id: string
  title: string
  description: string
  workspaceId: string
  createdBy: string
  createdDate: string
  modifiedDate: string
  locked: boolean
  author: string
  content?: any
}

export interface Workspace {
  id: string
  name: string
  slug: string
  description: string
  image?: string
  owner: string
  ownerId: string
  createdDate: string
  members: Member[]
}

export interface Notification {
  id: string
  type: "note" | "update" | "member"
  title: string
  description: string
  workspaceId: string
  timestamp: string
  read: boolean
}

export interface CurrentUser {
  id: string
  name: string
  email: string
  dob: string
  profileImage?: string
}

export interface AuthUser {
  id: string
  name: string
  email: string
  password: string
  dob: string
  profileImage?: string
}

interface AuthStore {
  isAuthenticated: boolean
  authUser: AuthUser | null
  allUsers: AuthUser[]

  signUp: (email: string, password: string, name: string, dob: string) => { success: boolean; error?: string }
  signIn: (email: string, password: string) => { success: boolean; error?: string }
  logout: () => void
  getAuthUser: () => AuthUser | null
}

interface AppStore extends AuthStore {
  currentUser: CurrentUser
  currentWorkspaceId: string
  workspaces: Workspace[]
  notifications: Notification[]
  notes: Note[]
  currentNoteId: string | null

  setCurrentNote: (noteId: string) => void
  getCurrentNote: () => Note | null
  updateCurrentNoteContent: (content: any) => void
  setCurrentUser: (user: CurrentUser) => void
  updateUserProfile: (data: Partial<CurrentUser>) => void

  createWorkspace: (workspace: Omit<Workspace, "id" | "members">) => string
  updateWorkspace: (id: string, data: Partial<Workspace>) => void
  deleteWorkspace: (id: string) => void
  setCurrentWorkspace: (id: string) => void
  getCurrentWorkspace: () => Workspace | undefined
  leaveWorkspace: (workspaceId: string) => void

  addMember: (workspaceId: string, member: Member) => void
  updateMemberRole: (workspaceId: string, memberId: string, role: Member["role"]) => void
  removeMember: (workspaceId: string, memberId: string) => void
  promoteToOwner: (workspaceId: string, memberId: string) => void

  createNote: (workspaceId: string, note: Omit<Note, "id">) => string
  updateNote: (workspaceId: string, noteId: string, data: Partial<Note>) => void
  deleteNote: (workspaceId: string, noteId: string) => void
  toggleNoteLock: (workspaceId: string, noteId: string) => void
  getNotesByWorkspace: (workspaceId: string) => Note[]
  getRecentNotes: (workspaceId: string, limit?: number) => Note[]

  addNotification: (notification: Omit<Notification, "id">) => void
  markNotificationAsRead: (id: string) => void
  dismissNotification: (id: string) => void

  canEditNote: (workspaceId: string, noteId: string) => boolean
  canDeleteNote: (workspaceId: string, noteId: string) => boolean
  canManageMembers: (workspaceId: string) => boolean
  userRole: (workspaceId: string) => Member["role"] | null
}

const mockUsers: AuthUser[] = [
  {
    id: "user-1",
    name: "Yash Panwar",
    email: "yash@example.com",
    password: "password123",
    dob: "1998-05-15",
    profileImage: "🎨",
  },
  {
    id: "user-2",
    name: "Trijal Kaushik",
    email: "trijal@example.com",
    password: "password123",
    dob: "1999-08-22",
    profileImage: "💼",
  },
]

const initialUser: CurrentUser = {
  id: "user-1",
  name: "Yash Panwar",
  email: "yash@example.com",
  dob: "1998-05-15",
  profileImage: "🎨",
}

const initialWorkspaces: Workspace[] = [
  {
    id: "ws-1",
    name: "Design System",
    slug: "design-system",
    description: "UI/UX design components and guidelines",
    image: "🎨",
    owner: "Yash Panwar",
    ownerId: "user-1",
    createdDate: "2024-11-15",
    members: [
      {
        id: "mem-1",
        name: "Yash Panwar",
        email: "yash@example.com",
        role: "owner",
        avatar: "🎨",
        joinedDate: "2024-11-15",
      },
      {
        id: "mem-2",
        name: "Priya Sharma",
        email: "priya@example.com",
        role: "editor",
        avatar: "✨",
        joinedDate: "2024-11-16",
      },
      {
        id: "mem-3",
        name: "Arjun Singh",
        email: "arjun@example.com",
        role: "viewer",
        avatar: "🚀",
        joinedDate: "2024-11-17",
      },
    ],
  },
  {
    id: "ws-2",
    name: "Backend Engineering",
    slug: "backend-engineering",
    description: "API and server architecture discussions",
    image: "⚙️",
    owner: "Trijal Kaushik",
    ownerId: "user-2",
    createdDate: "2024-10-01",
    members: [
      {
        id: "mem-4",
        name: "Trijal Kaushik",
        email: "trijal@example.com",
        role: "owner",
        avatar: "💼",
        joinedDate: "2024-10-01",
      },
      {
        id: "mem-5",
        name: "Divyaman Joshi",
        email: "divyaman@example.com",
        role: "admin",
        avatar: "💻",
        joinedDate: "2024-10-02",
      },
      {
        id: "mem-6",
        name: "Yash Panwar",
        email: "yash@example.com",
        role: "editor",
        avatar: "🎨",
        joinedDate: "2024-10-05",
      },
    ],
  },
  {
    id: "ws-3",
    name: "Product Launch",
    slug: "product-launch",
    description: "Q1 2025 product release planning",
    image: "🚀",
    owner: "Divyaman Joshi",
    ownerId: "user-3",
    createdDate: "2024-09-20",
    members: [
      {
        id: "mem-7",
        name: "Divyaman Joshi",
        email: "divyaman@example.com",
        role: "owner",
        avatar: "💻",
        joinedDate: "2024-09-20",
      },
      {
        id: "mem-8",
        name: "Anaya Reddy",
        email: "anaya@example.com",
        role: "admin",
        avatar: "📊",
        joinedDate: "2024-09-21",
      },
      {
        id: "mem-2",
        name: "Priya Sharma",
        email: "priya@example.com",
        role: "viewer",
        avatar: "✨",
        joinedDate: "2024-09-25",
      },
    ],
  },
]

const initialNotes: Note[] = [
  {
    id: "note-1",
    title: "Design System v2",
    description: "Complete redesign with new color palette",
    workspaceId: "ws-1",
    createdBy: "user-1",
    createdDate: "2024-11-18",
    modifiedDate: "2024-11-20",
    locked: false,
    author: "Yash Panwar",
  },
  {
    id: "note-2",
    title: "Brand Guidelines",
    description: "Typography, spacing, and components",
    workspaceId: "ws-1",
    createdBy: "user-1",
    createdDate: "2024-11-15",
    modifiedDate: "2024-11-19",
    locked: true,
    author: "Yash Panwar",
  },
  {
    id: "note-3",
    title: "Database Schema",
    description: "PostgreSQL schema for user management",
    workspaceId: "ws-2",
    createdBy: "user-2",
    createdDate: "2024-11-10",
    modifiedDate: "2024-11-18",
    locked: false,
    author: "Trijal Kaushik",
  },
  {
    id: "note-4",
    title: "Release Roadmap",
    description: "Timeline for Q1 product features",
    workspaceId: "ws-3",
    createdBy: "user-3",
    createdDate: "2024-11-12",
    modifiedDate: "2024-11-21",
    locked: false,
    author: "Divyaman Joshi",
  },
]

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      currentNoteId: null,

      setCurrentNote: (noteId) => set({ currentNoteId: noteId }),

      getCurrentNote: () => {
        const state = get()
        return state.notes.find((n) => n.id === state.currentNoteId) || null
      },

      updateCurrentNoteContent: (content) => {
        const state = get()
        const currentNote = state.getCurrentNote()
        if (!currentNote) return

        set({
          notes: state.notes.map((n) =>
            n.id === currentNote.id
              ? { ...n, content, modifiedDate: new Date().toISOString() }
              : n
          ),
        })
      },

      isAuthenticated: false,
      authUser: null,
      allUsers: mockUsers,

      signUp: (email: string, password: string, name: string, dob: string) => {
        const userExists = get().allUsers.some((u) => u.email === email)
        if (userExists) {
          return { success: false, error: "Email already registered" }
        }

        const newUser: AuthUser = {
          id: `user-${Date.now()}`,
          name,
          email,
          password,
          dob,
          profileImage: name.charAt(0).toUpperCase(),
        }

        set((state) => ({
          allUsers: [...state.allUsers, newUser],
          isAuthenticated: true,
          authUser: newUser,
          currentUser: {
            id: newUser.id,
            name: newUser.name,
            email: newUser.email,
            dob: newUser.dob,
            profileImage: newUser.profileImage,
          },
        }))

        return { success: true }
      },

      signIn: (email: string, password: string) => {
        const user = get().allUsers.find((u) => u.email === email && u.password === password)

        if (!user) {
          return { success: false, error: "Invalid email or password" }
        }

        set({
          isAuthenticated: true,
          authUser: user,
          currentUser: {
            id: user.id,
            name: user.name,
            email: user.email,
            dob: user.dob,
            profileImage: user.profileImage,
          },
        })

        return { success: true }
      },

      logout: () => {
        set({
          isAuthenticated: false,
          authUser: null,
          currentUser: initialUser, // Reset to initial or null
        })
      },

      getAuthUser: () => {
        return get().authUser
      },

      currentUser: initialUser,
      currentWorkspaceId: "ws-1",
      workspaces: initialWorkspaces,
      notifications: [],
      notes: initialNotes,
      

      setCurrentUser: (user) => set({ currentUser: user }),
      updateUserProfile: (data) =>
        set((state) => ({
          currentUser: { ...state.currentUser, ...data },
        })),

      createWorkspace: (workspace) => {
        const id = `ws-${Date.now()}`
        const state = get()
        set((s) => ({
          workspaces: [
            ...s.workspaces,
            {
              ...workspace,
              id,
              owner: state.currentUser.name,
              ownerId: state.currentUser.id,
              members: [
                {
                  id: `mem-${Date.now()}`,
                  name: state.currentUser.name,
                  email: state.currentUser.email,
                  role: "owner" as const,
                  avatar: state.currentUser.profileImage || "🏢",
                  joinedDate: new Date().toISOString().split("T")[0],
                },
              ],
            },
          ],
        }))

        setTimeout(() => {
          get().addNotification({
            type: "update",
            title: "Workspace Created",
            description: `"${workspace.name}" workspace has been created`,
            workspaceId: id,
            timestamp: new Date().toISOString(),
            read: false,
          })
        }, 600)

        return id
      },

      updateWorkspace: (id, data) =>
        set((state) => ({
          workspaces: state.workspaces.map((ws) => (ws.id === id ? { ...ws, ...data } : ws)),
        })),

      deleteWorkspace: (id) => {
        const workspace = get().workspaces.find((w) => w.id === id)
        if (workspace) {
          get().addNotification({
            type: "update",
            title: "Workspace Deleted",
            description: `"${workspace.name}" workspace has been deleted`,
            workspaceId: id,
            timestamp: new Date().toISOString(),
            read: false,
          })
        }

        set((state) => ({
          workspaces: state.workspaces.filter((ws) => ws.id !== id),
          currentWorkspaceId:
            state.currentWorkspaceId === id ? state.workspaces[0]?.id || "" : state.currentWorkspaceId,
        }))
      },

      setCurrentWorkspace: (id) => set({ currentWorkspaceId: id }),

      getCurrentWorkspace: () => {
        const state = get()
        return state.workspaces.find((ws) => ws.id === state.currentWorkspaceId)
      },

      leaveWorkspace: (workspaceId) => {
        const state = get()
        const workspace = state.workspaces.find((w) => w.id === workspaceId)

        if (workspace) {
          // Check if user is the owner
          if (workspace.ownerId === state.currentUser.id) {
            // Owner cannot leave unless they transfer ownership first
            return { success: false, error: "Owner must transfer ownership before leaving" }
          }

          get().addNotification({
            type: "update",
            title: "Left Workspace",
            description: `You have left "${workspace.name}" workspace`,
            workspaceId: workspaceId,
            timestamp: new Date().toISOString(),
            read: false,
          })
        }

        // Remove workspace entirely from user's view
        set((s) => ({
          workspaces: s.workspaces.filter((ws) => ws.id !== workspaceId),
          currentWorkspaceId: s.currentWorkspaceId === workspaceId
            ? s.workspaces.find(w => w.id !== workspaceId)?.id || ""
            : s.currentWorkspaceId,
        }))
      },

      addMember: (workspaceId, member) => {
        set((state) => ({
          workspaces: state.workspaces.map((ws) =>
            ws.id === workspaceId ? { ...ws, members: [...ws.members, member] } : ws,
          ),
        }))

        setTimeout(() => {
          get().addNotification({
            type: "member",
            title: "Member Added",
            description: `${member.name} has been added as ${member.role}`,
            workspaceId: workspaceId,
            timestamp: new Date().toISOString(),
            read: false,
          })
        }, 600)
      },

      updateMemberRole: (workspaceId, memberId, role) => {
        const member = get()
          .workspaces.find((w) => w.id === workspaceId)
          ?.members.find((m) => m.id === memberId)

        set((state) => ({
          workspaces: state.workspaces.map((ws) =>
            ws.id === workspaceId
              ? {
                ...ws,
                members: ws.members.map((m) => (m.id === memberId ? { ...m, role } : m)),
              }
              : ws,
          ),
        }))

        if (member) {
          setTimeout(() => {
            get().addNotification({
              type: "update",
              title: "Role Updated",
              description: `${member.name}'s role has been changed to ${role}`,
              workspaceId: workspaceId,
              timestamp: new Date().toISOString(),
              read: false,
            })
          }, 600)
        }
      },

      removeMember: (workspaceId, memberId) => {
        const state = get()

        // Add permission check
        if (!state.canManageMembers(workspaceId)) {
          return { success: false, error: "Insufficient permissions" }
        }

        // Prevent removing the owner
        const workspace = state.workspaces.find((w) => w.id === workspaceId)
        const member = workspace?.members.find((m) => m.id === memberId)

        if (member?.role === "owner") {
          return { success: false, error: "Cannot remove workspace owner" }
        }

        // ... rest of existing code
      },

      promoteToOwner: (workspaceId, memberId) => {
        const state = get()
        const workspace = state.workspaces.find((ws) => ws.id === workspaceId)
        if (!workspace) return

        const promotedMember = workspace.members.find((m) => m.id === memberId)
        const currentOwner = workspace.members.find((m) => m.role === "owner")
        set((s) => ({
          workspaces: s.workspaces.map((ws) =>
            ws.id === workspaceId
              ? {
                ...ws,
                members: ws.members.map((m) => {
                  if (m.id === memberId) return { ...m, role: "owner" as const }
                  if (m.id === currentOwner?.id) return { ...m, role: "admin" as const }
                  return m
                }),
              }
              : ws,
          ),
        }))

        if (promotedMember) {
          setTimeout(() => {
            get().addNotification({
              type: "update",
              title: "Member Promoted",
              description: `${promotedMember.name} has been promoted to Owner`,
              workspaceId: workspaceId,
              timestamp: new Date().toISOString(),
              read: false,
            })
          }, 600)
        }
        set((s) => ({
          workspaces: s.workspaces.map((ws) =>
            ws.id === workspaceId
              ? {
                ...ws,
                owner: promotedMember?.name || ws.owner, // Add this
                ownerId: memberId, // Add this
                members: ws.members.map((m) => {
                  if (m.id === memberId) return { ...m, role: "owner" as const }
                  if (m.id === currentOwner?.id) return { ...m, role: "admin" as const }
                  return m
                }),
              }
              : ws,
          ),
        }))
      },

      createNote: (workspaceId, note) => {
        const id = `note-${Date.now()}`
        const newNote = { ...note, id, workspaceId }

        set((state) => ({
          notes: [...state.notes, newNote],
          notifications: [
            {
              id: `notif-${Date.now()}`,
              type: "note",
              title: "Note Created",
              description: `"${note.title}" has been created`,
              workspaceId: workspaceId,
              timestamp: new Date().toISOString(),
              read: false,
            },
            ...state.notifications,
          ],
        }))

        return id
      },

      updateNote: (workspaceId, noteId, data) => {
        set((state) => ({
          notes: state.notes.map((n) => (n.id === noteId && n.workspaceId === workspaceId ? { ...n, ...data } : n)),
        }))
      },

      deleteNote: (workspaceId, noteId) => {
        const note = get().notes.find((n) => n.id === noteId && n.workspaceId === workspaceId)

        set((state) => ({
          notes: state.notes.filter((n) => !(n.id === noteId && n.workspaceId === workspaceId)),
        }))

        if (note) {
          setTimeout(() => {
            get().addNotification({
              type: "note",
              title: "Note Deleted",
              description: `"${note.title}" has been deleted`,
              workspaceId: workspaceId,
              timestamp: new Date().toISOString(),
              read: false,
            })
          }, 600)
        }
      },

      toggleNoteLock: (workspaceId, noteId) => {
        const state = get()
        const note = state.notes.find((n) => n.id === noteId && n.workspaceId === workspaceId)
        if (note) {
          const newLockedState = !note.locked
          state.updateNote(workspaceId, noteId, { locked: newLockedState })

          setTimeout(() => {
            get().addNotification({
              type: "update",
              title: "Note Lock Updated",
              description: `"${note.title}" has been ${newLockedState ? "locked" : "unlocked"}`,
              workspaceId: workspaceId,
              timestamp: new Date().toISOString(),
              read: false,
            })
          }, 600)
        }
      },

      getNotesByWorkspace: (workspaceId) => {
        return get().notes.filter((n) => n.workspaceId === workspaceId)
      },

      getRecentNotes: (workspaceId, limit = 4) => {
        return get()
          .getNotesByWorkspace(workspaceId)
          .sort((a, b) => new Date(b.modifiedDate).getTime() - new Date(a.modifiedDate).getTime())
          .slice(0, limit)
      },

      addNotification: (notification) =>
        set((state) => ({
          notifications: [
            {
              id: `notif-${Date.now()}`,
              ...notification,
            },
            ...state.notifications,
          ],
        })),

      markNotificationAsRead: (id) =>
        set((state) => ({
          notifications: state.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
        })),

      dismissNotification: (id) =>
        set((state) => ({
          notifications: state.notifications.filter((n) => n.id !== id),
        })),

      canEditNote: (workspaceId, noteId) => {
        const state = get()
        const userRole = state.userRole(workspaceId)
        const note = state.getNotesByWorkspace(workspaceId).find((n) => n.id === noteId)

        if (!userRole || !note) return false
        if (note.locked && userRole !== "owner" && userRole !== "admin") return false
        if (userRole === "viewer") return false

        return true
      },

      canDeleteNote: (workspaceId, noteId) => {
        const state = get()
        const userRole = state.userRole(workspaceId)
        return userRole === "owner" || userRole === "admin"
      },

      canManageMembers: (workspaceId) => {
        const state = get()
        const userRole = state.userRole(workspaceId)
        return userRole === "owner" || userRole === "admin"
      },

      userRole: (workspaceId) => {
        const state = get()
        const workspace = state.workspaces.find((ws) => ws.id === workspaceId)
        const member = workspace?.members.find((m) => m.email === state.currentUser.email)
        return member?.role || null
      },
    }),
    {
      name: "notes-app-store",
    },
  ),
)
