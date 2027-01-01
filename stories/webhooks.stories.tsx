import { fn } from "storybook/test"
import { Webhooks } from "@/components/auth/webhooks"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Developer/Webhooks",
  component: Webhooks,
  args: { onCreate: fn(), onTest: fn(), onDelete: fn() },
})

/** Endpoints and the events each one gets. */
export const Default = meta.story()
