import { Timeline } from "../components/Timeline";
import { experienceIntro, experiences } from "../constants";
const Experiences = () => {
  return (
    <div className="w-full">
      <Timeline data={experiences} intro={experienceIntro} />
    </div>
  );
};

export default Experiences;
