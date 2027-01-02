import { fn } from "storybook/test"
import { DeviceCode } from "@/components/auth/device-code"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Sign in/Device code",
  component: DeviceCode,
  args: { onSubmit: fn() },
})

/** Enter the code a CLI or TV shows. */
export const Default = meta.story()

/** The code is wrong or too old. */
export const ExpiredCode = meta.story({
  args: {
    defaultCode: "WDJBMJHT",
    error: "That code has expired. Start again on your device.",
  },
})
