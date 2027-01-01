import { fn } from "storybook/test"
import { AccountChooser } from "@/components/auth/account-chooser"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Sign in/Account chooser",
  component: AccountChooser,
  args: { onSelect: fn(), onAdd: fn() },
  argTypes: { logo: { control: false } },
})

/** Picks one of the accounts on this device, or adds another. */
export const Default = meta.story()
