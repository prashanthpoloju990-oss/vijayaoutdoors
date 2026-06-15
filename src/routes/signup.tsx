import { createFileRoute } from "@tanstack/react-router";
import { FullScreenSignup } from "@/components/ui/full-screen-signup";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Signup — MR.HUB" },
      { name: "description", content: "Join MR.HUB." },
    ],
  }),
  component: SignupPage,
});

function SignupPage() {
  return <FullScreenSignup />;
}
