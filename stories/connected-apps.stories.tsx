import { fn } from "storybook/test"
import { ConnectedApps } from "@/components/auth/connected-apps"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Account/Connected apps",
  component: ConnectedApps,
  args: { onRevoke: fn() },
})

/** Apps the user allowed, with a way to disconnect one. */
export const Default = meta.story()

/** No app has access. */
export const Empty = meta.story({
  args: { apps: [] },
})
