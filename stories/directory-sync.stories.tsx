import { fn } from "storybook/test"
import { DirectorySync } from "@/components/auth/directory-sync"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Connections/Directory sync",
  component: DirectorySync,
  args: {
    endpoint: "https://auth.example.com/scim/v2",
    onCreateToken: fn(() => "sample-token-shown-once"),
  },
})

/** SCIM base URL, a token shown once, and recent activity. */
export const Default = meta.story()

/** A token exists, so creating another one replaces it. */
export const Connected = meta.story({
  args: { hasToken: true, status: "Active" },
})
