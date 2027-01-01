"use client"

import { useId, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CopyField } from "@/components/auth/copy-field"
import {
  PanelBadge,
  PanelFrame,
  PanelHeader,
  PanelSection,
} from "@/components/auth/panel-frame"

export type SsoConnectionValues =
  | {
      protocol: "saml"
      entityId: string
      signInUrl: string
      certificate: string
    }
  | {
      protocol: "oidc"
      issuer: string
      clientId: string
      clientSecret: string
    }

export type SsoConnectionProps = {
  title?: string
  description?: string
  /** Your side of the connection. The admin copies these into their provider. */
  serviceProvider: {
    acsUrl: string
    entityId: string
    redirectUri: string
  }
  defaultProtocol?: "saml" | "oidc"
  /** Short state next to the title, for example "Active". */
  status?: string
  submitLabel?: string
  className?: string
  onSubmit?: (values: SsoConnectionValues) => void | Promise<void>
  /** Shows a test button when set. */
  onTest?: () => void | Promise<void>
}

export function SsoConnection({
  title = "Single sign-on",
  description = "Let members sign in with your identity provider.",
  serviceProvider,
  defaultProtocol = "saml",
  status,
  submitLabel = "Save connection",
  className,
  onSubmit,
  onTest,
}: SsoConnectionProps) {
  const [protocol, setProtocol] = useState(defaultProtocol)
  const id = useId()

  return (
    <PanelFrame className={className}>
      <PanelHeader title={title} description={description}>
        {status ? <PanelBadge>{status}</PanelBadge> : null}
      </PanelHeader>
      <fieldset className="flex flex-wrap gap-2">
        <legend className="sr-only">Protocol</legend>
        {(["saml", "oidc"] as const).map((option) => (
          <label
            key={option}
            className="flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium has-[:checked]:border-primary"
          >
            <input
              type="radio"
              name={`${id}-protocol`}
              className="size-4 accent-primary"
              checked={protocol === option}
              onChange={() => setProtocol(option)}
            />
            {option === "saml" ? "SAML 2.0" : "OpenID Connect"}
          </label>
        ))}
      </fieldset>
      <PanelSection
        title="1. Add these to your identity provider"
        description="Create an app there, then copy the values over."
      >
        {protocol === "saml" ? (
          <div className="grid gap-4 sm:grid-cols-2">
            <CopyField key="acs" label="ACS URL" value={serviceProvider.acsUrl} />
            <CopyField
              key="entity"
              label="Entity ID"
              value={serviceProvider.entityId}
            />
          </div>
        ) : (
          <CopyField
            key="redirect"
            label="Redirect URI"
            value={serviceProvider.redirectUri}
          />
        )}
      </PanelSection>
      <PanelSection
        title="2. Enter what your provider gives you"
        description={
          protocol === "saml"
            ? "All three are in the provider's SAML metadata."
            : "Your provider shows these after you create the app."
        }
      >
        <form
          // A new form per protocol, so no value carries over.
          key={protocol}
          className="grid gap-4"
          onSubmit={(event) => {
            event.preventDefault()
            const data = new FormData(event.currentTarget)
            const read = (name: string) => String(data.get(name) ?? "").trim()
            void onSubmit?.(
              protocol === "saml"
                ? {
                    protocol,
                    entityId: read("entityId"),
                    signInUrl: read("signInUrl"),
                    certificate: read("certificate"),
                  }
                : {
                    protocol,
                    issuer: read("issuer"),
                    clientId: read("clientId"),
                    clientSecret: read("clientSecret"),
                  },
            )
          }}
        >
          {protocol === "saml" ? (
            <>
              <div className="grid gap-2">
                <Label htmlFor={`${id}-entity`}>Provider entity ID</Label>
                <Input id={`${id}-entity`} name="entityId" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor={`${id}-url`}>Sign-in URL</Label>
                <Input
                  id={`${id}-url`}
                  name="signInUrl"
                  type="url"
                  placeholder="https://"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor={`${id}-cert`}>X.509 certificate</Label>
                <textarea
                  id={`${id}-cert`}
                  name="certificate"
                  rows={5}
                  spellCheck={false}
                  placeholder="-----BEGIN CERTIFICATE-----"
                  className="w-full rounded-md border border-input bg-background px-3 py-2 font-mono text-xs placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  required
                />
              </div>
            </>
          ) : (
            <>
              <div className="grid gap-2">
                <Label htmlFor={`${id}-issuer`}>Issuer URL</Label>
                <Input
                  id={`${id}-issuer`}
                  name="issuer"
                  type="url"
                  placeholder="https://"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor={`${id}-client`}>Client ID</Label>
                <Input
                  id={`${id}-client`}
                  name="clientId"
                  autoComplete="off"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor={`${id}-secret`}>Client secret</Label>
                <Input
                  id={`${id}-secret`}
                  name="clientSecret"
                  type="password"
                  autoComplete="off"
                  required
                />
              </div>
            </>
          )}
          <div className="flex gap-2">
            <Button type="submit">{submitLabel}</Button>
            {onTest ? (
              <Button
                type="button"
                variant="outline"
                onClick={() => void onTest()}
              >
                Test sign-in
              </Button>
            ) : null}
          </div>
        </form>
      </PanelSection>
    </PanelFrame>
  )
}
