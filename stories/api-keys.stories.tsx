import { fn } from "storybook/test"
import { ApiKeys } from "@/components/auth/api-keys"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Developer/API keys",
  component: ApiKeys,
  args: { onCreate: fn(() => "sample-key-shown-once"), onRevoke: fn() },
})

/** Creates a key, shows it once, and revokes old ones. */
export const Default = meta.story()

/** No keys yet. */
export const Empty = meta.story({
  args: { keys: [] },
})
