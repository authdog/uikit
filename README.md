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
  <a href="https://authdog.github.io/uikit/">Storybook</a>
  ·
  <a href="#install">Install</a>
  ·
  <a href="#features">Features</a>
  ·
  <a href="#docs">Docs</a>
  ·
  <a href="#usage">Usage</a>
  ·
  <a href="#develop">Develop</a>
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
bunx --bun shadcn@latest add https://www.authdog.com/r/enterprise.json   # organization admin screens
```

## Features

- The files land in `components/auth`. Edit the markup, the copy, and the layout there.
- Screens use the shadcn `button`, `input`, and `label`, and the CSS variables from `shadcn init`.
- Sign-in, sign-up, one-time passcode, magic link, password reset, sessions, sign-in methods, an account menu, organization members, and an organization switcher.
- SSO sign-in, email verification, an account chooser, app consent, authenticator setup, passkeys, recovery codes, device codes, profile, connected accounts, connected apps, and account deletion.
- Enterprise: organization settings, invitations, roles, groups, SSO connections, directory sync, domains, API keys, webhooks, an audit log, and AI agents.
- Each screen takes callbacks. Point them at the Authdog SDK or at your own API.
- Sign-in and sign-up take your logo, put providers above or below the form, and read every fixed string from `labels`, so you can translate them.

## Docs

https://www.authdog.com/product/uikit

Every screen, with its props and a theme switcher, is in the [Storybook](https://authdog.github.io/uikit/).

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
| `members` | People in an organization, with search, roles, and invite |
| `org-switcher` | Menu that switches the active organization |
| `sso-sign-in` | Work email or company domain, then on to the identity provider |
| `verify-email` | Tells a new user to open the verification link, and resends it |
| `account-chooser` | Picks one of the accounts on this device, or adds another |
| `oauth-consent` | Shows what an app asks for, and allows or denies it |
| `authenticator-setup` | QR code, setup key, and the first code from the app |
| `passkeys` | Passkeys on the account, with add and remove |
| `recovery-codes` | One-time codes to copy or download, with a check that they are saved |
| `profile` | Name, username, photo, and email |
| `connected-apps` | Apps the user allowed, with a way to disconnect one |
| `delete-account` | Says what is lost, and asks the user to type their email |
| `waitlist` | Asks for an email, then shows that the person is on the list |
| `organization-list` | Full-page organization picker, with invitations and the personal account |
| `contact-methods` | Emails and phone numbers, with verify, primary, and remove |
| `device-code` | Takes the code a CLI or TV shows, to sign that device in |
| `connected-accounts` | Social accounts linked to this one, with connect and disconnect |
| `user-profile` | The account screens in one card, with room for your own pages |

The enterprise screens, for the admins of an organization:

| Name | What it does |
| --- | --- |
| `enterprise` | All of the screens below |
| `create-organization` | Name and URL name, which follows the name until it is edited |
| `organization-settings` | Name, description, sign-in rules, and deletion |
| `invitations` | Invites people with a role, and lists who has not joined |
| `accept-invitation` | What an invited person sees before they join |
| `roles` | A grid of roles and permissions, saved together |
| `groups` | Groups with a role, including ones synced from a directory |
| `sso-connection` | Connects a SAML or OpenID Connect identity provider |
| `directory-sync` | SCIM base URL, a token shown once, and recent activity |
| `domains` | Adds a domain and verifies it with a DNS record |
| `api-keys` | Creates a key, shows it once, and revokes old ones |
| `webhooks` | Endpoints and the events each one gets |
| `audit-log` | Who changed what, with search, an action filter, and export |
| `agents` | Agents, the tools they may call, and calls that wait for approval |
| `organization-profile` | Settings, members, invitations, and domains in one card |

`SignIn` calls `onSubmit` with `{ email, password, identifier, identifierType }` and `onProvider` with the provider id (`google`, `github`, `microsoft`, `apple`, or any id you pass).

Sign-in and sign-up also take:

| Prop | What it does |
| --- | --- |
| `logo` | Your mark, shown above the title |
| `providersPosition` | `"top"` or `"bottom"` (the default) |
| `labels` | Any of the fixed strings: field labels, the divider, `Continue with {provider}`, the footer link |
| `withPassword` | `false` leaves the password out, for passcode or magic link flows |
| `error` | A message above the form |
| `identifiers` | Sign-in only. Any of `"email"` (the default), `"username"`, and `"phone"` |
| `onPasskey` | Sign-in only. Shows a passkey button |
| `lastUsed` | Sign-in only. A provider id or `"passkey"`, marked with a badge |
| `withName`, `withUsername`, `withPhone` | Sign-up only. Which fields to show |
| `terms` | Sign-up only. Text for a required checkbox |

```tsx
<SignIn
  logo={<Logo />}
  title="Connectez-vous à Northwind"
  submitLabel="Continuer"
  withPassword={false}
  providersPosition="top"
  labels={{ email: "E-mail", divider: "ou", continueWith: "Continuer avec {provider}" }}
/>
```

Screens that show a new key or token (`api-keys`, `directory-sync`) take it from the return value of the callback and show it once. The kit does not check permissions: enforce every admin action on your server.

## Develop

```bash
bun install
bun run storybook        # every screen on http://localhost:6006
bun run typecheck
bun run registry         # rebuild public/r from src and registry.json
```

Sources are in `src/components/auth`. `registry.json` lists what each item installs, and `bun run registry` writes the JSON that `shadcn add` reads. Run it after you change a source file and commit the result. Stories are in `stories`, one file per screen.

The `button`, `input`, and `label` in `src/components/ui` are stand-ins so this repo builds on its own. They are not part of the kit: `shadcn add` installs the real ones in your project.

## License

[MIT](LICENSE)
