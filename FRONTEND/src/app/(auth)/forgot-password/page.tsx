import { ForgotPasswordPage } from "@/public/pages/ForgotPasswordPage";
import { GuestOnly } from "@/components/providers/RouteGuards";

export default function Page() {
  return (
    <GuestOnly>
      <ForgotPasswordPage />
    </GuestOnly>
  );
}
