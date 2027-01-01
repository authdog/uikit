import { fn } from "storybook/test"
import { Security } from "@/components/auth/security"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Account/Sign-in methods",
  component: Security,
})

/** The ways an account can get back in. Display only. */
export const Default = meta.story()

/** Pass `onAction` and each method gets a button. */
export const WithActions = meta.story({
  args: { onAction: fn() },
})
