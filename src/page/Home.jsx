"use client";

import Achievement from "./Achievement";
import AllTutor from "./AllTutor";
import Banner from "./Banner";
import Blog from "./Blog";
import Faq from "./Faq";
import HowWorks from "./HowWorks";
import StudentSays from "./StudentSays";
import StudySession from "./StudySession";

const Home = () => {
  return (
    <div className="bg-cream text-ink overflow-x-hidden">
      <Banner />
      <Blog />
      <StudySession />
      <HowWorks />
      <AllTutor />
      <StudentSays />
      <Faq />
      <Achievement />
    </div>
  );
};

export default Home;
