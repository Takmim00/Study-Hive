import ViewAllMetarials from "@/Dashboard/admin/ViewAllMetarials";
import PrivateRoute from "@/routes/PrivateRoute";
import AdminRoute from "@/routes/AdminRoute";

export const metadata = {
  title: "Study Hive || View All Materials",
};

export default function ViewAllMaterialsPage() {
  return (
    <PrivateRoute>
      <AdminRoute>
        <ViewAllMetarials />
      </AdminRoute>
    </PrivateRoute>
  );
}
