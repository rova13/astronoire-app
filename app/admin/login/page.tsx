import LoginForm from "./LoginForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Connexion · Espace admin",
};

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <h1 className="font-bebas text-5xl text-center mb-2">
          Espace dirigeant
        </h1>
        <p className="text-zinc-500 text-center text-sm mb-10">
          Connectez-vous pour accéder au tableau de bord
        </p>

        <LoginForm />
      </div>
    </div>
  );
}
