import StudentDashboard from "@/Dashboard/student/StudentDashboard";
import PrivateRoute from "@/routes/PrivateRoute";
import StudentRoute from "@/routes/StudentRoute";

export const metadata = {
  title: "Study Hive || Student Dashboard",
};

export default function StudentDashboardPage() {
  return (
    <PrivateRoute>
      <StudentRoute>
        <StudentDashboard />
      </StudentRoute>
    </PrivateRoute>
  );
}
