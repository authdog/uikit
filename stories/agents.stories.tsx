import { fn } from "storybook/test"
import { Agents } from "@/components/auth/agents"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Oversight/AI agents",
  component: Agents,
  args: { onAdd: fn(), onSuspend: fn(), onDecide: fn() },
})

/** Agents, the tools they may call, and calls that wait for approval. */
export const Default = meta.story()

/** No tool call needs a decision. */
export const NothingWaiting = meta.story({
  args: { approvals: [] },
})
