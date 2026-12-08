import CreateStudy from "@/Dashboard/tutor/CreateStudy";
import PrivateRoute from "@/routes/PrivateRoute";
import TutorRoute from "@/routes/TutorRoute";

export const metadata = {
  title: "Study Hive || Create Study Session",
};

export default function CreateStudyPage() {
  return (
    <PrivateRoute>
      <TutorRoute>
        <CreateStudy />
      </TutorRoute>
    </PrivateRoute>
  );
}
