import { fn } from "storybook/test"
import { UserProfile } from "@/components/auth/user-profile"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Account/Account settings",
  component: UserProfile,
  args: {
    onNavigate: fn(),
    profile: { onSubmit: fn(), onChangePhoto: fn() },
    contacts: {
      onAdd: fn(),
      onVerify: fn(),
      onMakePrimary: fn(),
      onRemove: fn(),
    },
    security: { onAction: fn() },
    sessions: { onRevoke: fn() },
    connectedApps: { onRevoke: fn() },
    deleteAccount: { onDelete: fn() },
  },
})

/** The account screens in one card. Each takes its own props. */
export const Default = meta.story()

/** Your own page, and two built-in ones left out. */
export const CustomSections = meta.story({
  args: {
    connectedApps: false,
    contacts: false,
    extraSections: [
      {
        id: "notifications",
        label: "Notifications",
        content: <p className="p-6 text-sm sm:p-8">Your page here.</p>,
      },
    ],
    defaultSection: "notifications",
  },
})
