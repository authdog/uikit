import { fn } from "storybook/test"
import { ConnectedAccounts } from "@/components/auth/connected-accounts"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Account/Connected accounts",
  component: ConnectedAccounts,
  args: { onConnect: fn(), onDisconnect: fn() },
})

/** Social accounts linked to this one. */
export const Default = meta.story()
