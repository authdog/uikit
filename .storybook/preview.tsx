import addonDocs from "@storybook/addon-docs"
import { definePreview } from "@storybook/react-vite"
import "./preview.css"
import { ACCENTS, FONTS, RADII, themeStyle } from "./theme"

/**
 * Every story sits on a themed surface. The toolbar sets the same variables a
 * shadcn project keeps in its CSS: color, radius, font, and light or dark.
 */
export default definePreview({
  addons: [addonDocs()],
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    backgrounds: { disable: true },
    controls: { expanded: true },
  },
  globalTypes: {
    mode: {
      description: "Light or dark",
      toolbar: {
        title: "Mode",
        items: [
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
        ],
        dynamicTitle: true,
      },
    },
    accent: {
      description: "Primary color",
      toolbar: {
        title: "Color",
        items: ACCENTS.map(({ value, title }) => ({ value, title })),
        dynamicTitle: true,
      },
    },
    radius: {
      description: "Corner radius, in rem",
      toolbar: {
        title: "Radius",
        items: RADII.map((value) => ({ value, title: `Radius ${value}` })),
        dynamicTitle: true,
      },
    },
    font: {
      description: "Typeface",
      toolbar: {
        title: "Font",
        items: FONTS.map(({ value, title }) => ({ value, title })),
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    mode: "light",
    accent: "blue",
    radius: "0.625",
    font: "sans",
  },
  decorators: [
    (Story, context) => (
      <div
        style={themeStyle(context.globals)}
        className={`flex justify-center bg-muted px-4 py-10 text-foreground ${
          context.globals.mode === "dark" ? "dark" : ""
        } ${context.viewMode === "docs" ? "" : "min-h-screen items-center"}`}
      >
        <Story />
      </div>
    ),
  ],
})
