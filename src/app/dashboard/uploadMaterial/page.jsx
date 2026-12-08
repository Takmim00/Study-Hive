import UploadMetarial from "@/Dashboard/tutor/UploadMetarial";
import PrivateRoute from "@/routes/PrivateRoute";
import TutorRoute from "@/routes/TutorRoute";

export const metadata = {
  title: "Study Hive || Upload Material",
};

export default function UploadMaterialPage() {
  return (
    <PrivateRoute>
      <TutorRoute>
        <UploadMetarial />
      </TutorRoute>
    </PrivateRoute>
  );
}
