import StudyMetarials from "@/Dashboard/student/StudyMetarials";
import PrivateRoute from "@/routes/PrivateRoute";
import StudentRoute from "@/routes/StudentRoute";

export const metadata = {
  title: "Study Hive || Study Materials",
};

export default function StudyMetarialsPage() {
  return (
    <PrivateRoute>
      <StudentRoute>
        <StudyMetarials />
      </StudentRoute>
    </PrivateRoute>
  );
}
