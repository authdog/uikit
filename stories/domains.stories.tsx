import { fn } from "storybook/test"
import { Domains } from "@/components/auth/domains"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Connections/Domains",
  component: Domains,
  args: { onAdd: fn(), onVerify: fn(), onRemove: fn() },
})

/** Adds a domain and verifies it with a DNS record. */
export const Default = meta.story()
