import ProtectedRoute from "@/components/ProtectedRoute";
import ProfileSettingsForm from "@/components/ProfileSettingsForm";

export default function AdminProfilePage() {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <ProfileSettingsForm />
    </ProtectedRoute>
  );
}