import { defineMain } from "@storybook/react-vite/node"

export default defineMain({
  framework: "@storybook/react-vite",
  stories: ["../stories/**/*.mdx", "../stories/**/*.stories.tsx"],
  addons: ["@storybook/addon-docs"],
  // Sidebar order: the order a user meets the screens in.
  storySorts: [
    {
      order: [
        "Introduction",
        "Sign in",
        ["Sign in", "Sign up", "Passcode", "Magic link"],
        "Recovery",
        ["Forgot password", "Reset password"],
        "Account",
        ["Sessions", "Sign-in methods", "Account menu"],
        "Organizations",
        ["Organization switcher", "Members"],
      ],
    },
  ],
  // No usage reports from this repo, a contributor's machine, or CI.
  core: { disableTelemetry: true },
})
