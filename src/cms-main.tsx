import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import { ContentManager } from "./App";
import { loadCoursePack, loadCoursePacks, resetCoursePack, saveCoursePack, type CoursePack } from "./content";
import "./styles.css";
import "./blueprint.css";
import "./enhancements.css";

function ContentBankApp() {
  const [course, setCourse] = useState<CoursePack>(() => loadCoursePacks().find(pack => pack.id === "ccmp") || loadCoursePack());
  const save = (next: CoursePack) => {
    setCourse(next);
    saveCoursePack(next);
  };

  return (
    <ContentManager
      course={course}
      onSave={save}
      onReset={() => save(resetCoursePack())}
    />
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ContentBankApp />
  </StrictMode>,
);
