import ViewDetails from "@/Dashboard/student/ViewDetails";
import PrivateRoute from "@/routes/PrivateRoute";
import StudentRoute from "@/routes/StudentRoute";

export const metadata = {
  title: "Study Hive || Booked Session Details",
};

export default function ViewBookedDetailsPage() {
  return (
    <PrivateRoute>
      <StudentRoute>
        <ViewDetails />
      </StudentRoute>
    </PrivateRoute>
  );
}
