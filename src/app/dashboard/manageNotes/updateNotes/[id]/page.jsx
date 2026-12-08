import UpdateNote from "@/Dashboard/student/UpdateNote";
import PrivateRoute from "@/routes/PrivateRoute";
import StudentRoute from "@/routes/StudentRoute";

export const metadata = {
  title: "Study Hive || Update Note",
};

export default function UpdateNotePage() {
  return (
    <PrivateRoute>
      <StudentRoute>
        <UpdateNote />
      </StudentRoute>
    </PrivateRoute>
  );
}
