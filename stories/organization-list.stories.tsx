import { fn } from "storybook/test"
import { OrganizationList } from "@/components/auth/organization-list"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Organizations/Organization list",
  component: OrganizationList,
  args: { onSelect: fn(), onAcceptInvitation: fn(), onCreate: fn() },
})

/** Full-page picker, for after sign-in. */
export const Default = meta.story()

export const WithPersonalAndInvitations = meta.story({
  args: {
    personalAccount: { id: "me", name: "Alex Chen", detail: "Personal account" },
    invitations: [{ id: "harbor", name: "Harbor Freight Co", detail: "Invited" }],
  },
})
