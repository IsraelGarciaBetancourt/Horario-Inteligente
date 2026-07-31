import React, { useState } from "react";
import { Search, BookOpen, Check, ChevronRight, ChevronDown, AlertTriangle } from "lucide-react";
import NRCCard from "./NRCCard";
import { checkNRCHoverConflict } from "../utils/conflictDetector";

export default function CourseList({
  courses,
  selectedNRCsMap,
  conflictSlotIds,
  onSelectNRC,
  onHoverStart,
  onHoverEnd,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [openCourseId, setOpenCourseId] = useState(null);

  const filtered = courses.filter((course) => {
    const q = searchTerm.toLowerCase();
    return (
      course.name.toLowerCase().includes(q) ||
      course.code?.toLowerCase().includes(q) ||
      course.nrcs.some(
        (n) =>
          n.nrc.includes(q) ||
          n.teacher?.toLowerCase().includes(q) ||
          n.section?.toLowerCase().includes(q)
      )
    );
  });

  const toggleCourse = (id) => setOpenCourseId((prev) => (prev === id ? null : id));

  return (
    <div className="left-panel">
      {/* ── Header ── */}
      <div className="panel-header">
        <div className="panel-title-row">
          <BookOpen size={15} style={{ color: "#818cf8", flexShrink: 0 }} />
          <span className="panel-title">Mis Cursos</span>
          <span className="panel-count">{courses.length} materia(s)</span>
        </div>
        <div className="search-box">
          <Search size={13} className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Buscar curso o NRC…"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* ── Course List ── */}
      <div className="courses-scroll">
        {filtered.length === 0 && (
          <div className="empty-state">No se encontraron cursos.</div>
        )}

        {filtered.map((course) => {
          const isOpen = openCourseId === course.id;
          const selectedNRC = selectedNRCsMap[course.id];
          const hasSelected = Boolean(selectedNRC);

          // Check if selected NRC of this course has a conflict
          const selectedNrcObj = course.nrcs.find((n) => n.nrc === selectedNRC);
          const hasConflictOnSelected =
            hasSelected &&
            selectedNrcObj?.schedules?.some((sch) =>
              conflictSlotIds.has(`${course.id}-${selectedNRC}-${sch.day}-${sch.startTime}`)
            );

          return (
            <div key={course.id} className={`course-item${isOpen ? " course-item--open" : ""}`}>
              {/* ── Course Header Card ── */}
              <button
                className={`course-card-btn${hasSelected ? " has-selection" : ""}${hasConflictOnSelected ? " has-conflict-course" : ""}`}
                onClick={() => toggleCourse(course.id)}
                aria-expanded={isOpen}
              >
                {/* Left: color dot + name */}
                <div className="course-card-left">
                  <span
                    className="course-dot"
                    style={{ background: course.color }}
                  />
                  <div className="course-card-info">
                    <span className="course-card-name">{course.name}</span>
                    <span className="course-card-meta">
                      {course.nrcs.length} opción(es)
                    </span>
                  </div>
                </div>

                {/* Right: status + chevron */}
                <div className="course-card-right">
                  {hasConflictOnSelected ? (
                    <span className="status-badge conflict-badge">
                      <AlertTriangle size={10} />
                      Choque
                    </span>
                  ) : hasSelected ? (
                    <span className="status-badge selected-status-badge">
                      <Check size={10} strokeWidth={3} />
                      {selectedNRC}
                    </span>
                  ) : (
                    <span className="status-badge pending-badge">
                      Sin elegir
                    </span>
                  )}
                  {isOpen ? (
                    <ChevronDown size={14} style={{ color: "var(--text-dim)", flexShrink: 0 }} />
                  ) : (
                    <ChevronRight size={14} style={{ color: "var(--text-dim)", flexShrink: 0 }} />
                  )}
                </div>
              </button>

              {/* ── NRC Options Panel (expanded) ── */}
              {isOpen && (
                <div className="nrc-options-panel">
                  {course.nrcs.map((nrcObj) => {
                    const isSelected = selectedNRC === nrcObj.nrc;
                    const hasConflict =
                      isSelected &&
                      nrcObj.schedules?.some((sch) =>
                        conflictSlotIds.has(
                          `${course.id}-${nrcObj.nrc}-${sch.day}-${sch.startTime}`
                        )
                      );
                    const willConflictOnHover =
                      !isSelected &&
                      checkNRCHoverConflict(course, nrcObj, courses, selectedNRCsMap);

                    return (
                      <NRCCard
                        key={nrcObj.nrc}
                        course={course}
                        nrcObj={nrcObj}
                        isSelected={isSelected}
                        hasConflict={hasConflict}
                        willConflictOnHover={willConflictOnHover}
                        onSelect={onSelectNRC}
                        onHoverStart={onHoverStart}
                        onHoverEnd={onHoverEnd}
                      />
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
