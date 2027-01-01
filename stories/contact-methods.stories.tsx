import { fn } from "storybook/test"
import { ContactMethods } from "@/components/auth/contact-methods"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Account/Emails and phone numbers",
  component: ContactMethods,
  args: {
    onAdd: fn(),
    onVerify: fn(),
    onMakePrimary: fn(),
    onRemove: fn(),
  },
})

/** The primary address cannot be removed. */
export const Default = meta.story()

export const EmailsOnly = meta.story({
  args: { phones: false },
})
