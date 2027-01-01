import { fn } from "storybook/test"
import { AuditLog } from "@/components/auth/audit-log"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Oversight/Audit log",
  component: AuditLog,
  args: { onExport: fn(), onLoadMore: fn() },
})

/** Who changed what, with search, an action filter, and export. */
export const Default = meta.story()

/** Nothing recorded yet. */
export const Empty = meta.story({
  args: { events: [] },
})
