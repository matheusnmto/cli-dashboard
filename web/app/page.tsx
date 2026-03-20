import { parseProjects } from "@/lib/parseProjects";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProjectList from "@/components/ProjectList";
import SystemInfo from "@/components/SystemInfo";

export default function Home() {
  const projects = parseProjects();

  return (
    <>
      <Navbar />
      <Hero />
      <ProjectList projects={projects} />
      <SystemInfo />
    </>
  );
}
