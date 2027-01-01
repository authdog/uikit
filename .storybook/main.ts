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
        [
          "Sign in",
          "Sign up",
          "Passcode",
          "Magic link",
          "Single sign-on",
          "Verify email",
          "Account chooser",
          "App consent",
          "Waitlist",
        ],
        "Recovery",
        ["Forgot password", "Reset password"],
        "Multi-factor",
        ["Authenticator setup", "Passkeys", "Recovery codes"],
        "Account",
        [
          "Account settings",
          "Profile",
          "Emails and phone numbers",
          "Sessions",
          "Sign-in methods",
          "Connected apps",
          "Account menu",
          "Delete account",
        ],
        "Organizations",
        [
          "Organization switcher",
          "Organization list",
          "Organization profile",
          "Create organization",
          "Organization settings",
          "Members",
          "Invitations",
          "Accept invitation",
        ],
        "Access",
        ["Roles", "Groups"],
        "Connections",
        ["SSO connection", "Directory sync", "Domains"],
        "Developer",
        ["API keys", "Webhooks"],
        "Oversight",
        ["Audit log", "AI agents"],
      ],
    },
  ],
  // No usage reports from this repo, a contributor's machine, or CI.
  core: { disableTelemetry: true },
})
