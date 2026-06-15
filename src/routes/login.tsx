import { createFileRoute } from "@tanstack/react-router";
import { FullScreenSignup } from "@/components/ui/full-screen-signup";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Login — MR.HUB" },
      { name: "description", content: "Sign in to MR.HUB." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  return <FullScreenSignup />;
}
