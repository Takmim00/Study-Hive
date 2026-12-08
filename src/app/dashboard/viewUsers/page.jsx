import ViewUser from "@/Dashboard/admin/ViewUser";
import PrivateRoute from "@/routes/PrivateRoute";
import AdminRoute from "@/routes/AdminRoute";

export const metadata = {
  title: "Study Hive || View Users",
};

export default function ViewUsersPage() {
  return (
    <PrivateRoute>
      <AdminRoute>
        <ViewUser />
      </AdminRoute>
    </PrivateRoute>
  );
}
