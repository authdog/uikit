"use client"

import {
  AtSign,
  Blocks,
  MonitorSmartphone,
  ShieldCheck,
  Trash2,
  UserRound,
} from "lucide-react"
import { ConnectedApps, type ConnectedAppsProps } from "@/components/auth/connected-apps"
import { ContactMethods, type ContactMethodsProps } from "@/components/auth/contact-methods"
import { DeleteAccount, type DeleteAccountProps } from "@/components/auth/delete-account"
import { Profile, type ProfileProps } from "@/components/auth/profile"
import { Security, type SecurityProps } from "@/components/auth/security"
import { Sessions, type SessionsProps } from "@/components/auth/sessions"
import {
  EMBEDDED,
  type SettingsSection,
  SettingsShell,
} from "@/components/auth/settings-shell"

export type UserProfileProps = {
  title?: string
  /** Props for each screen. Pass `false` to leave one out. */
  profile?: ProfileProps | false
  contacts?: ContactMethodsProps | false
  security?: SecurityProps | false
  sessions?: SessionsProps | false
  connectedApps?: ConnectedAppsProps | false
  /** Shown only when set. */
  deleteAccount?: DeleteAccountProps
  /** Your own pages, after the built-in ones. */
  extraSections?: SettingsSection[]
  /** Set it to control the open section, for example from the URL. */
  activeSection?: string
  defaultSection?: string
  className?: string
  onNavigate?: (sectionId: string) => void
}

export function UserProfile({
  title = "Account",
  profile,
  contacts,
  security,
  sessions,
  connectedApps,
  deleteAccount,
  extraSections = [],
  activeSection,
  defaultSection,
  className,
  onNavigate,
}: UserProfileProps) {
  const sections: SettingsSection[] = []
  if (profile !== false) {
    sections.push({
      id: "profile",
      label: "Profile",
      icon: <UserRound />,
      content: <Profile {...profile} className={EMBEDDED} />,
    })
  }
  if (contacts !== false) {
    sections.push({
      id: "contacts",
      label: "Emails and phones",
      icon: <AtSign />,
      content: <ContactMethods {...contacts} className={EMBEDDED} />,
    })
  }
  if (security !== false) {
    sections.push({
      id: "security",
      label: "Sign-in methods",
      icon: <ShieldCheck />,
      content: <Security {...security} className={EMBEDDED} />,
    })
  }
  if (sessions !== false) {
    sections.push({
      id: "sessions",
      label: "Sessions",
      icon: <MonitorSmartphone />,
      content: <Sessions {...sessions} className={EMBEDDED} />,
    })
  }
  if (connectedApps !== false) {
    sections.push({
      id: "connected-apps",
      label: "Connected apps",
      icon: <Blocks />,
      content: <ConnectedApps {...connectedApps} className={EMBEDDED} />,
    })
  }
  sections.push(...extraSections)
  if (deleteAccount) {
    sections.push({
      id: "delete-account",
      label: "Delete account",
      icon: <Trash2 />,
      content: <DeleteAccount {...deleteAccount} className={EMBEDDED} />,
    })
  }

  return (
    <SettingsShell
      title={title}
      sections={sections}
      activeId={activeSection}
      defaultId={defaultSection}
      className={className}
      onNavigate={onNavigate}
    />
  )
}
