<h1 align="center">Authdog UI Kit</h1>

<p align="center">
<b>Authentication screens you copy into your project and theme like shadcn.</b>
</p>

<p align="center">
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/License-MIT-blue.svg" /></a>
</p>

<p align="center">
  <a href="https://www.authdog.com/product/uikit">Site</a>
  ·
  <a href="#install">Install</a>
  ·
  <a href="#features">Features</a>
  ·
  <a href="#docs">Docs</a>
  ·
  <a href="#usage">Usage</a>
  ·
  <a href="#license">License</a>
</p>

```tsx
import { SignIn } from "@/components/auth/sign-in"

export function LoginPage() {
  return (
    <SignIn
      title="Sign in to Northwind"
      onSubmit={async ({ email, password }) => {
        await fetch("/api/sign-in", {
          method: "POST",
          body: JSON.stringify({ email, password }),
        })
      }}
      onProvider={(provider) => {
        window.location.href = `/api/oauth/${provider}`
      }}
    />
  )
}
```

## Install

The project needs [Bun](https://bun.sh) and a [shadcn](https://ui.shadcn.com) setup (Tailwind and CSS variables).

```bash
bunx --bun shadcn@latest add https://www.authdog.com/r/auth.json
```

## Features

- The files land in `components/auth`. Edit the markup, the copy, and the layout there.
- Screens use the shadcn `button`, `input`, and `label`, and the CSS variables from `shadcn init`.
- Sign-in, sign-up, one-time passcode, magic link, password reset, sessions, sign-in methods, and an account menu.
- Each screen takes callbacks. Point them at the Authdog SDK or at your own API.

## Docs

https://www.authdog.com/product/uikit

## Usage

Add one screen with `https://www.authdog.com/r/<name>.json`. To use `@authdog/sign-in`, set `"registries": { "@authdog": "https://www.authdog.com/r/{name}.json" }` in `components.json`.

| Name | What it does |
| --- | --- |
| `sign-in` | Email, password, and the providers you pass in |
| `sign-up` | Name, email, password, and providers |
| `otp` | Six-digit code, with paste and arrow keys |
| `magic-link` | Asks for an email, then shows the sent state |
| `forgot-password` | Asks for an email and confirms the reset link |
| `reset-password` | New password and a matching confirm field |
| `sessions` | Devices on the account, and a sign-out for each |
| `security` | Passkeys, authenticator, email codes, password |
| `user-menu` | Avatar button that opens the account menu |

`SignIn` calls `onSubmit` with `{ email, password }` and `onProvider` with the provider id (`google`, `github`, `microsoft`, `apple`, or any id you pass).

## License

[MIT](LICENSE)
