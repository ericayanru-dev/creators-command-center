import { ResetPasswordPage } from "@/public/pages/ResetPasswordPage";
import { GuestOnly } from "@/components/providers/RouteGuards";

export default function Page() {
  return (
    <GuestOnly>
      <ResetPasswordPage />
    </GuestOnly>
  );
}
