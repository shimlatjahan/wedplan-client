import ProtectedRoute from "@/components/ProtectedRoute";
import ProfileSettingsForm from "@/components/ProfileSettingsForm";

export default function VendorProfilePage() {
  return (
    <ProtectedRoute allowedRoles={["vendor"]}>
      <ProfileSettingsForm />
    </ProtectedRoute>
  );
}