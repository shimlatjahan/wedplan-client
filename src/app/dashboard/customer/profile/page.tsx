import ProtectedRoute from "@/components/ProtectedRoute";
import ProfileSettingsForm from "@/components/ProfileSettingsForm";

export default function CustomerProfilePage() {
  return (
    <ProtectedRoute allowedRoles={["customer"]}>
      <ProfileSettingsForm />
    </ProtectedRoute>
  );
}