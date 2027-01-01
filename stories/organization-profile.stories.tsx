import { fn } from "storybook/test"
import { OrganizationProfile } from "@/components/auth/organization-profile"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Organizations/Organization profile",
  component: OrganizationProfile,
  args: {
    onNavigate: fn(),
    settings: { onSubmit: fn(), onDelete: fn() },
    members: { onInvite: fn(), onChangeRole: fn(), onRemove: fn() },
  },
})

/** The organization screens in one card. Each takes its own props. */
export const Default = meta.story()
