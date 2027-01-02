/**
 * The themes the Storybook toolbar switches between. The same values as the
 * preview on https://www.authdog.com/product/uikit, written the way a shadcn
 * project stores them: one CSS variable per token.
 */
export type Mode = "light" | "dark"

/** HSL channels. */
const BASE: Record<Mode, Record<string, string>> = {
  light: {
    background: "0 0% 100%",
    foreground: "0 0% 3.9%",
    card: "0 0% 100%",
    "card-foreground": "0 0% 3.9%",
    popover: "0 0% 100%",
    "popover-foreground": "0 0% 3.9%",
    primary: "0 0% 9%",
    "primary-foreground": "0 0% 98%",
    muted: "0 0% 96.1%",
    "muted-foreground": "0 0% 45.1%",
    accent: "0 0% 96.1%",
    "accent-foreground": "0 0% 9%",
    border: "0 0% 89.8%",
    input: "0 0% 89.8%",
    ring: "0 0% 3.9%",
  },
  dark: {
    background: "0 0% 3.9%",
    foreground: "0 0% 98%",
    card: "0 0% 7%",
    "card-foreground": "0 0% 98%",
    popover: "0 0% 7%",
    "popover-foreground": "0 0% 98%",
    primary: "0 0% 98%",
    "primary-foreground": "0 0% 9%",
    muted: "0 0% 14.9%",
    "muted-foreground": "0 0% 63.9%",
    accent: "0 0% 14.9%",
    "accent-foreground": "0 0% 98%",
    border: "0 0% 18%",
    input: "0 0% 18%",
    ring: "0 0% 83.1%",
  },
}

type Accent = {
  value: string
  title: string
  /** Primary and its foreground, per mode. Neutral keeps the base values. */
  colors?: Record<Mode, { primary: string; foreground: string }>
}

export const ACCENTS: readonly Accent[] = [
  { value: "neutral", title: "Neutral" },
  {
    value: "blue",
    title: "Blue",
    colors: {
      light: { primary: "221 83% 53%", foreground: "0 0% 100%" },
      dark: { primary: "213 94% 68%", foreground: "222 47% 11%" },
    },
  },
  {
    value: "violet",
    title: "Violet",
    colors: {
      light: { primary: "262 83% 58%", foreground: "0 0% 100%" },
      dark: { primary: "255 92% 76%", foreground: "261 73% 12%" },
    },
  },
  {
    value: "green",
    title: "Green",
    colors: {
      light: { primary: "163 94% 24%", foreground: "0 0% 100%" },
      dark: { primary: "158 64% 52%", foreground: "166 91% 9%" },
    },
  },
  {
    value: "rose",
    title: "Rose",
    colors: {
      light: { primary: "345 83% 41%", foreground: "0 0% 100%" },
      dark: { primary: "351 95% 71%", foreground: "343 88% 12%" },
    },
  },
  {
    value: "orange",
    title: "Orange",
    colors: {
      light: { primary: "17 88% 40%", foreground: "0 0% 100%" },
      dark: { primary: "27 96% 61%", foreground: "13 81% 10%" },
    },
  },
  {
    value: "teal",
    title: "Teal",
    colors: {
      light: { primary: "175 77% 26%", foreground: "0 0% 100%" },
      dark: { primary: "171 77% 64%", foreground: "176 84% 9%" },
    },
  },
  {
    value: "pink",
    title: "Pink",
    colors: {
      light: { primary: "333 71% 51%", foreground: "0 0% 100%" },
      dark: { primary: "329 86% 70%", foreground: "336 84% 12%" },
    },
  },
]

export const RADII = ["0", "0.375", "0.625", "1"] as const

/** Stacks a browser already has, so a story never waits for a download. */
export const FONTS = [
  { value: "sans", title: "Sans", stack: "Inter, system-ui, sans-serif" },
  {
    value: "serif",
    title: "Serif",
    stack: 'Georgia, "Times New Roman", Times, serif',
  },
  {
    value: "rounded",
    title: "Rounded",
    stack:
      'ui-rounded, "SF Pro Rounded", "Hiragino Maru Gothic ProN", Quicksand, system-ui, sans-serif',
  },
  {
    value: "mono",
    title: "Mono",
    stack: 'ui-monospace, "SF Mono", Menlo, Consolas, monospace',
  },
] as const

export type ThemeGlobals = {
  mode?: string
  accent?: string
  radius?: string
  font?: string
}

/** The CSS variables for one toolbar state, ready for a `style` prop. */
export function themeStyle(globals: ThemeGlobals): Record<string, string> {
  const mode: Mode = globals.mode === "dark" ? "dark" : "light"
  const tokens = { ...BASE[mode] }
  const colors = ACCENTS.find((item) => item.value === globals.accent)?.colors
  if (colors) {
    tokens.primary = colors[mode].primary
    tokens["primary-foreground"] = colors[mode].foreground
    tokens.ring = colors[mode].primary
  }
  const font = FONTS.find((item) => item.value === globals.font) ?? FONTS[0]
  const style: Record<string, string> = {
    "--radius": `${globals.radius ?? "0.625"}rem`,
    fontFamily: font.stack,
    colorScheme: mode,
  }
  for (const [name, value] of Object.entries(tokens)) {
    style[`--${name}`] = `hsl(${value})`
  }
  return style
}
