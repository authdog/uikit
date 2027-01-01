import { fn } from "storybook/test"
import { RecoveryCodes } from "@/components/auth/recovery-codes"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Multi-factor/Recovery codes",
  component: RecoveryCodes,
  args: {
    codes: [
      "sample-0001",
      "sample-0002",
      "sample-0003",
      "sample-0004",
      "sample-0005",
      "sample-0006",
      "sample-0007",
      "sample-0008",
    ],
    onDone: fn(),
  },
})

/** One-time codes to copy or download, with a check that they are saved. */
export const Default = meta.story()

/** Pass `onRegenerate` to offer a new set. */
export const WithRegenerate = meta.story({
  args: { onRegenerate: fn() },
})
