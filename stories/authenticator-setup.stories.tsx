import { fn } from "storybook/test"
import { AuthenticatorSetup } from "@/components/auth/authenticator-setup"
import preview from "../.storybook/preview"

/** Looks like a QR code but does not scan. Render your otpauth:// URI here. */
const sampleQrCode = (
  <svg viewBox="0 0 21 21" role="img" aria-label="Sample QR code" fill="currentColor">
    {[
      [0, 0],
      [14, 0],
      [0, 14],
    ].map(([x, y]) => (
      <path
        key={`${x}-${y}`}
        fillRule="evenodd"
        d={`M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5zM${x + 2} ${y + 2}h3v3h-3z`}
      />
    ))}
    {Array.from({ length: 441 }, (_, i) => [i % 21, Math.floor(i / 21)])
      .filter(
        ([x, y]) =>
          !(x < 8 && y < 8) &&
          !(x > 12 && y < 8) &&
          !(x < 8 && y > 12) &&
          (x * 7 + y * 11 + x * y) % 5 < 2,
      )
      .map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />
      ))}
  </svg>
)

const meta = preview.meta({
  title: "Multi-factor/Authenticator setup",
  component: AuthenticatorSetup,
  args: {
    qrCode: sampleQrCode,
    secret: "EXAMPLE SETUP KEY",
    onSubmit: fn(),
    onCancel: fn(),
  },
  argTypes: { qrCode: { control: false } },
})

/** QR code, setup key, and the first code from the app. */
export const Default = meta.story()

/** The code did not match. */
export const WrongCode = meta.story({
  args: { error: "That code did not match. Try the next one." },
})
