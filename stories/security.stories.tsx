import { Security } from "@/components/auth/security"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Account/Sign-in methods",
  component: Security,
})

/** The ways an account can get back in. Display only. */
export const Default = meta.story()
