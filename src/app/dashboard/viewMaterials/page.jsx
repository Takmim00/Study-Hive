import VeiwMetarils from "@/Dashboard/tutor/VeiwMetarils";
import PrivateRoute from "@/routes/PrivateRoute";
import TutorRoute from "@/routes/TutorRoute";

export const metadata = {
  title: "Study Hive || View Materials",
};

export default function ViewMaterialsPage() {
  return (
    <PrivateRoute>
      <TutorRoute>
        <VeiwMetarils />
      </TutorRoute>
    </PrivateRoute>
  );
}
