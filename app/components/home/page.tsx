import { AboutMe } from "./sections/AboutMe";
import { Testimonials } from "./sections/Testimonials";
import WorkSkill from "./sections/WorkSkill";
import MyProjects from "./sections/MyProjects";
import LetsTalk from "./sections/LetsTalk";
import ResumeSection from "./sections/ResumeSection";

export default function HeroPage() {

  return (
    <main className="flex flex-col">
      <AboutMe />
      <WorkSkill />
      <MyProjects/>
      <ResumeSection/>
      <Testimonials/>
      <LetsTalk/>
    </main>
  );

}
