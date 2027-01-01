import { fn } from "storybook/test"
import { Invitations } from "@/components/auth/invitations"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Organizations/Invitations",
  component: Invitations,
  args: { onInvite: fn(), onResend: fn(), onCancel: fn() },
})

/** Invites people with a role, and lists who has not joined. */
export const Default = meta.story()

/** Everyone has joined. */
export const Empty = meta.story({
  args: { invitations: [] },
})
