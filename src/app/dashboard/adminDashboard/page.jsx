import AdminDashboard from "@/Dashboard/admin/AdminDashboard";
import PrivateRoute from "@/routes/PrivateRoute";
import AdminRoute from "@/routes/AdminRoute";

export const metadata = {
  title: "Study Hive || Admin Dashboard",
};

export default function AdminDashboardPage() {
  return (
    <PrivateRoute>
      <AdminRoute>
        <AdminDashboard />
      </AdminRoute>
    </PrivateRoute>
  );
}
