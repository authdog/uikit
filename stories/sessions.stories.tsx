import { fn } from "storybook/test"
import { Sessions } from "@/components/auth/sessions"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Account/Sessions",
  component: Sessions,
  args: { onRevoke: fn() },
})

/** Devices signed in to the account, with a way to sign one out. */
export const Default = meta.story()

export const YourData = meta.story({
  args: {
    sessions: [
      {
        id: "1",
        name: "ThinkPad X1",
        detail: "Firefox · This device",
        current: true,
      },
      { id: "2", name: "Pixel 9", detail: "Chrome · 5 minutes ago", mobile: true },
    ],
  },
})
