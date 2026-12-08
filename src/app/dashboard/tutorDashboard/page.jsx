import TutorDashboard from "@/Dashboard/tutor/TutorDashboard";
import PrivateRoute from "@/routes/PrivateRoute";
import TutorRoute from "@/routes/TutorRoute";

export const metadata = {
  title: "Study Hive || Tutor Dashboard",
};

export default function TutorDashboardPage() {
  return (
    <PrivateRoute>
      <TutorRoute>
        <TutorDashboard />
      </TutorRoute>
    </PrivateRoute>
  );
}
