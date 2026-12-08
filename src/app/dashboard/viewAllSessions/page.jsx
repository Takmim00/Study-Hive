import ViewAllSession from "@/Dashboard/admin/ViewAllSession";
import PrivateRoute from "@/routes/PrivateRoute";
import AdminRoute from "@/routes/AdminRoute";

export const metadata = {
  title: "Study Hive || View All Sessions",
};

export default function ViewAllSessionsPage() {
  return (
    <PrivateRoute>
      <AdminRoute>
        <ViewAllSession />
      </AdminRoute>
    </PrivateRoute>
  );
}
