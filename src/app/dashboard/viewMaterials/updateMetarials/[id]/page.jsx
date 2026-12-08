import UpdateMetarials from "@/Dashboard/tutor/UpdateMetarials";
import PrivateRoute from "@/routes/PrivateRoute";
import TutorRoute from "@/routes/TutorRoute";

export const metadata = {
  title: "Study Hive || Update Material",
};

export default function UpdateMetarialsPage() {
  return (
    <PrivateRoute>
      <TutorRoute>
        <UpdateMetarials />
      </TutorRoute>
    </PrivateRoute>
  );
}
