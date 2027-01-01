import { fn } from "storybook/test"
import { SignIn } from "@/components/auth/sign-in"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Sign in/Sign in",
  component: SignIn,
  args: { onSubmit: fn(), onProvider: fn() },
  argTypes: { logo: { control: false } },
})

/** Email, password, and a button for each provider you pass in. */
export const Default = meta.story()

/** Your mark above the title, email only, and a link to sign-up. */
export const EmailFirst = meta.story({
  args: {
    logo: <span className="text-xl font-semibold leading-none">N</span>,
    title: "Sign in to Northwind",
    description: "",
    withPassword: false,
    providers: [
      { id: "google", name: "Google" },
      { id: "microsoft", name: "Microsoft" },
    ],
    signUpHref: "#",
    labels: {
      signUpPrompt: "Don't have an account?",
      signUpLink: "Get started",
    },
  },
})

export const ProvidersOnTop = meta.story({
  args: { providersPosition: "top" },
})

export const NoProviders = meta.story({
  args: { providers: [] },
})

/** Every fixed string is in `labels`, so the screen reads in any language. */
export const French = meta.story({
  args: {
    title: "Connectez-vous à Northwind",
    description: "Utilisez votre e-mail professionnel pour continuer.",
    submitLabel: "Continuer",
    signUpHref: "#",
    labels: {
      email: "E-mail",
      emailPlaceholder: "vous@entreprise.com",
      password: "Mot de passe",
      forgotPassword: "Mot de passe oublié ?",
      divider: "ou",
      continueWith: "Continuer avec {provider}",
      signUpPrompt: "Pas encore de compte ?",
      signUpLink: "Créer un compte",
      showPassword: "Afficher le mot de passe",
      hidePassword: "Masquer le mot de passe",
    },
  },
})

/** One field for email or username, a phone link, a passkey, and a badge. */
export const AllMethods = meta.story({
  args: {
    identifiers: ["email", "username", "phone"],
    lastUsed: "google",
    onPasskey: fn(),
  },
})

export const WithError = meta.story({
  args: { error: "That email and password do not match." },
})

/** The buttons wait for the promise `onSubmit` returns. */
export const Pending = meta.story({
  args: {
    onSubmit: () => new Promise((resolve) => setTimeout(resolve, 2000)),
  },
})
