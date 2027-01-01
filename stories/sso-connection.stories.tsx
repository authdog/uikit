import { fn } from "storybook/test"
import { SsoConnection } from "@/components/auth/sso-connection"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Connections/SSO connection",
  component: SsoConnection,
  args: {
    serviceProvider: {
      acsUrl: "https://auth.example.com/saml/acs",
      entityId: "https://auth.example.com/saml/metadata",
      redirectUri: "https://auth.example.com/oidc/callback",
    },
    onSubmit: fn(),
  },
})

/** Connects a SAML or OpenID Connect identity provider. */
export const Default = meta.story()

/** Starts on OpenID Connect, with a test button. */
export const OpenIdConnect = meta.story({
  args: { defaultProtocol: "oidc", status: "Active", onTest: fn() },
})
