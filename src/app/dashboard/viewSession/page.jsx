import VeiwSession from "@/Dashboard/tutor/VeiwSession";
import PrivateRoute from "@/routes/PrivateRoute";
import TutorRoute from "@/routes/TutorRoute";

export const metadata = {
  title: "Study Hive || View Sessions",
};

export default function ViewSessionPage() {
  return (
    <PrivateRoute>
      <TutorRoute>
        <VeiwSession />
      </TutorRoute>
    </PrivateRoute>
  );
}
