"use client"

import { Building2, Globe, Mail, UsersRound } from "lucide-react"
import { Domains, type DomainsProps } from "@/components/auth/domains"
import { Invitations, type InvitationsProps } from "@/components/auth/invitations"
import { Members, type MembersProps } from "@/components/auth/members"
import {
  OrganizationSettings,
  type OrganizationSettingsProps,
} from "@/components/auth/organization-settings"
import {
  EMBEDDED,
  type SettingsSection,
  SettingsShell,
} from "@/components/auth/settings-shell"

export type OrganizationProfileProps = {
  title?: string
  /** Props for each screen. Pass `false` to leave one out. */
  settings?: OrganizationSettingsProps | false
  members?: MembersProps | false
  invitations?: InvitationsProps | false
  domains?: DomainsProps | false
  /** Your own pages, or other screens from the kit, such as Roles. */
  extraSections?: SettingsSection[]
  /** Set it to control the open section, for example from the URL. */
  activeSection?: string
  defaultSection?: string
  className?: string
  onNavigate?: (sectionId: string) => void
}

export function OrganizationProfile({
  title = "Organization",
  settings,
  members,
  invitations,
  domains,
  extraSections = [],
  activeSection,
  defaultSection,
  className,
  onNavigate,
}: OrganizationProfileProps) {
  const sections: SettingsSection[] = []
  if (settings !== false) {
    sections.push({
      id: "settings",
      label: "General",
      icon: <Building2 />,
      content: <OrganizationSettings {...settings} className={EMBEDDED} />,
    })
  }
  if (members !== false) {
    sections.push({
      id: "members",
      label: "Members",
      icon: <UsersRound />,
      content: <Members {...members} className={EMBEDDED} />,
    })
  }
  if (invitations !== false) {
    sections.push({
      id: "invitations",
      label: "Invitations",
      icon: <Mail />,
      content: <Invitations {...invitations} className={EMBEDDED} />,
    })
  }
  if (domains !== false) {
    sections.push({
      id: "domains",
      label: "Domains",
      icon: <Globe />,
      content: <Domains {...domains} className={EMBEDDED} />,
    })
  }
  sections.push(...extraSections)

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
