import VeiwBooked from "@/Dashboard/student/VeiwBooked";
import PrivateRoute from "@/routes/PrivateRoute";
import StudentRoute from "@/routes/StudentRoute";

export const metadata = {
  title: "Study Hive || Booked Sessions",
};

export default function ViewBookedPage() {
  return (
    <PrivateRoute>
      <StudentRoute>
        <VeiwBooked />
      </StudentRoute>
    </PrivateRoute>
  );
}
