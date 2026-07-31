import React, { useState, useEffect, useRef } from "react";
import { INITIAL_COURSES } from "./data/initialData";
import { getFlatScheduleSlots, detectConflicts } from "./utils/conflictDetector";
import Header from "./components/Header";
import CourseList from "./components/CourseList";
import ScheduleGrid from "./components/ScheduleGrid";
import ConflictAlert from "./components/ConflictAlert";
import { toPng } from "html-to-image";
import confetti from "canvas-confetti";

const STORAGE_KEY_COURSES = "oferta_horaria_courses_v3";
const STORAGE_KEY_SELECTED = "oferta_horaria_selected_nrcs_v3";

export default function App() {
  // Always use exact INITIAL_COURSES list
  const [courses] = useState(INITIAL_COURSES);

  // Selected NRCs per course: { [courseId]: nrcNumber }
  const [selectedNRCsMap, setSelectedNRCsMap] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY_SELECTED);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return { "course-dv": "30188 / 30187" };
  });

  // Hover preview NRC state
  const [hoverPreviewNRC, setHoverPreviewNRC] = useState(null);
  const scheduleGridRef = useRef(null);

  // Save selection to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_SELECTED, JSON.stringify(selectedNRCsMap));
  }, [selectedNRCsMap]);

  // Compute active slots and conflicts
  const flatSlots = getFlatScheduleSlots(courses, selectedNRCsMap);
  const { conflicts, conflictSlotIds } = detectConflicts(flatSlots);

  const selectedCount = Object.keys(selectedNRCsMap).filter(
    (key) => selectedNRCsMap[key] && courses.some((c) => c.id === key)
  ).length;

  // Toggle selection of NRC card
  const handleSelectNRC = (courseId, nrcNumber) => {
    setSelectedNRCsMap((prev) => {
      if (prev[courseId] === nrcNumber) {
        const copy = { ...prev };
        delete copy[courseId];
        return copy;
      }
      return { ...prev, [courseId]: nrcNumber };
    });
  };

  // Clear all selections
  const handleClearSelection = () => {
    setSelectedNRCsMap({});
  };

  // Export schedule to image PNG
  const handleExportImage = async () => {
    if (!scheduleGridRef.current) return;
    try {
      const dataUrl = await toPng(scheduleGridRef.current, { cacheBust: true });
      const link = document.createElement("a");
      link.download = `Mi_Horario_Universitario.png`;
      link.href = dataUrl;
      link.click();

      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err) {
      console.error("Error al exportar imagen:", err);
    }
  };

  return (
    <div className="app-container">
      <Header
        selectedCount={selectedCount}
        totalCoursesCount={courses.length}
        conflictCount={conflicts.length}
        onClearSelection={handleClearSelection}
        onExportImage={handleExportImage}
      />

      <ConflictAlert conflicts={conflicts} />

      <div className="main-layout">
        <CourseList
          courses={courses}
          selectedNRCsMap={selectedNRCsMap}
          conflictSlotIds={conflictSlotIds}
          onSelectNRC={handleSelectNRC}
          onHoverStart={(course, nrcObj) => setHoverPreviewNRC({ course, nrcObj })}
          onHoverEnd={() => setHoverPreviewNRC(null)}
        />

        <ScheduleGrid
          flatSlots={flatSlots}
          conflictSlotIds={conflictSlotIds}
          hoverPreviewNRC={hoverPreviewNRC}
          containerRef={scheduleGridRef}
        />
      </div>
    </div>
  );
}
