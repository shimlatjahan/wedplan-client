import ProtectedRoute from "@/components/ProtectedRoute";
import ProfileSettingsForm from "@/components/ProfileSettingsForm";

export default function SharedProfilePage() {
  return (
    <ProtectedRoute allowedRoles={["customer", "vendor", "admin"]}>
      <ProfileSettingsForm />
    </ProtectedRoute>
  );
}