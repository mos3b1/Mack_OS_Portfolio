import { locations } from "#constants/page";
import { useGSAP } from "@gsap/react";
import clsx from "clsx";
import gsap from "gsap";
import React from "react";
import Draggable from "gsap/Draggable";
import useLocationStore from "#store/lacation";
import useWindowStore from "#store/window";
gsap.registerPlugin(Draggable);
const projects = locations.work?.children ?? [];
const Home = () => {
  const { setActiveLocation } = useLocationStore();
  const { openWindow } = useWindowStore();

  const handleOpenWindow = (project) => {
    setActiveLocation(project);
    openWindow("finder");
  };

  useGSAP(() => {
    Draggable.create(".folder");
  }, []);
  return (
    <section id="home">
      <ul>
        {projects.map((project) => (
          <li
            key={project.id}
            className={clsx("groupe folder", project.windowPosition)}
            onClick={()=>handleOpenWindow(project)}
          >
            <img src="/images/folder.png" alt={project.name} />
            <p>{project.name}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Home;
