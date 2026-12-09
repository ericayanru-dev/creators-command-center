import { SignupPage } from "@/public/pages/SignupPage";
import { GuestOnly } from "@/components/providers/RouteGuards";

export default function Page() {
  return (
    <GuestOnly>
      <SignupPage />
    </GuestOnly>
  );
}
