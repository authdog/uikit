import { fn } from "storybook/test"
import { CreateOrganization } from "@/components/auth/create-organization"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Organizations/Create organization",
  component: CreateOrganization,
  args: { onSubmit: fn() },
  argTypes: { logo: { control: false } },
})

/** Name and URL name, which follows the name until it is edited. */
export const Default = meta.story()

/** The URL name is in use. */
export const SlugTaken = meta.story({
  args: { slugPrefix: "app.example.com/", error: "That URL name is taken." },
})
