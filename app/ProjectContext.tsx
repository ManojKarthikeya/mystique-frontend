"use client";
import React, { createContext, useContext, useState } from "react";

const defaultData = {
  repoUrl: "",
  uuid: "",
  projectName: "",
  description: "",
  scope: "",
  features: [
    {
      name: "",
      description: "",
      functionalRequirements: [""],
      nonFunctionalRequirements: [""]
    }
  ],
  modules: [
    {
      name: "",
      purpose: ""
    }
  ],
  technologies: [""],
  compatibilityRequirement: "",
  userStories: [""]
};

const ProjectContext = createContext({
  data: defaultData,
  setData: (d: any) => {}
});

export function useProject() {
  return useContext(ProjectContext);
}

export function ProjectProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState(defaultData);
  return (
    <ProjectContext.Provider value={{ data, setData }}>
      {children}
    </ProjectContext.Provider>
  );
}
