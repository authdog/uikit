import { fn } from "storybook/test"
import { SignUp } from "@/components/auth/sign-up"
import preview from "../.storybook/preview"

const meta = preview.meta({
  title: "Sign in/Sign up",
  component: SignUp,
  args: { onSubmit: fn(), onProvider: fn() },
  argTypes: { logo: { control: false } },
})

/** Name, email, and password, with the same provider row as sign-in. */
export const Default = meta.story()

export const WithLogo = meta.story({
  args: {
    logo: <span className="text-xl font-semibold leading-none">N</span>,
    title: "Create your Northwind account",
    signInHref: "#",
  },
})

export const ProvidersOnTop = meta.story({
  args: { providersPosition: "top" },
})

export const Spanish = meta.story({
  args: {
    title: "Crea tu cuenta",
    description: "Empieza con tu correo. Puedes añadir una passkey después.",
    submitLabel: "Crear cuenta",
    signInHref: "#",
    labels: {
      name: "Nombre",
      email: "Correo electrónico",
      password: "Contraseña",
      divider: "o",
      continueWith: "Continuar con {provider}",
      signInPrompt: "¿Ya tienes una cuenta?",
      signInLink: "Inicia sesión",
    },
  },
})

export const AllFields = meta.story({
  args: {
    withUsername: true,
    withPhone: true,
    terms: (
      <>
        I agree to the{" "}
        <a href="#" className="text-foreground underline underline-offset-4">
          terms of service
        </a>
        .
      </>
    ),
  },
})

export const WithError = meta.story({
  args: { error: "An account with that email already exists." },
})
