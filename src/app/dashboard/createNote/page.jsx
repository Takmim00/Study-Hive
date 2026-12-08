import CreateNote from "@/Dashboard/student/CreateNote";
import PrivateRoute from "@/routes/PrivateRoute";
import StudentRoute from "@/routes/StudentRoute";

export const metadata = {
  title: "Study Hive || Create Note",
};

export default function CreateNotePage() {
  return (
    <PrivateRoute>
      <StudentRoute>
        <CreateNote />
      </StudentRoute>
    </PrivateRoute>
  );
}
