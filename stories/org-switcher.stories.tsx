import { fn } from "storybook/test"
import { OrgSwitcher } from "@/components/auth/org-switcher"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Organizations/Organization switcher",
  component: OrgSwitcher,
  args: { onSelect: fn(), onCreate: fn() },
  // Room for the menu the button opens.
  decorators: [
    (Story) => (
      <div className="flex min-h-64 w-full max-w-sm justify-start">
        <Story />
      </div>
    ),
  ],
})

/** Click it to pick another organization. */
export const Default = meta.story()

/** With a personal account, an invitation, and a link to the settings. */
export const Full = meta.story({
  args: {
    personalAccount: { id: "me", name: "Alex Chen", detail: "Personal account" },
    organizations: [
      { id: "northwind", name: "Northwind", detail: "Admin" },
      { id: "juniper", name: "Juniper Labs", detail: "Member" },
    ],
    activeId: "northwind",
    invitations: [{ id: "harbor", name: "Harbor Freight Co", detail: "Invited" }],
    onManage: fn(),
    onAcceptInvitation: fn(),
  },
})
