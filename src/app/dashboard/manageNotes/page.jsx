import ManageNote from "@/Dashboard/student/ManageNote";
import PrivateRoute from "@/routes/PrivateRoute";
import StudentRoute from "@/routes/StudentRoute";

export const metadata = {
  title: "Study Hive || Manage Notes",
};

export default function ManageNotesPage() {
  return (
    <PrivateRoute>
      <StudentRoute>
        <ManageNote />
      </StudentRoute>
    </PrivateRoute>
  );
}
