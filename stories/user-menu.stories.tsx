import { fn } from "storybook/test"
import { UserMenu } from "@/components/auth/user-menu"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Account/Account menu",
  component: UserMenu,
  args: { onSignOut: fn() },
  // Room for the menu the button opens.
  decorators: [
    (Story) => (
      <div className="flex min-h-48 w-full max-w-sm justify-end">
        <Story />
      </div>
    ),
  ],
})

/** Avatar button. Click it to open the menu. */
export const Default = meta.story()
