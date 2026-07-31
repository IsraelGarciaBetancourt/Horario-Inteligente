import React from "react";
import { DAYS_OF_WEEK, TIME_SLOTS } from "../data/initialData";
import { timeToMinutes } from "../utils/conflictDetector";
import { AlertTriangle, Clock } from "lucide-react";

const ROW_H = 52; // matches --row-h in CSS
const START_HOUR = 7;
const END_HOUR = 22;
const TOTAL_MINS = (END_HOUR - START_HOUR) * 60;

function getTopPx(timeStr) {
  const mins = timeToMinutes(timeStr) - START_HOUR * 60;
  return Math.max(0, (mins / TOTAL_MINS) * (ROW_H * (TIME_SLOTS.length - 1)));
}

function getHeightPx(startTimeStr, endTimeStr) {
  const dur = timeToMinutes(endTimeStr) - timeToMinutes(startTimeStr);
  return Math.max(22, (dur / TOTAL_MINS) * (ROW_H * (TIME_SLOTS.length - 1)));
}

export default function ScheduleGrid({
  flatSlots,
  conflictSlotIds,
  hoverPreviewNRC,
  containerRef
}) {
  // Build preview slots from hovered NRC (only if not already selected)
  const previewSlots = [];
  if (hoverPreviewNRC?.nrcObj?.schedules) {
    const isAlreadySelected = flatSlots.some(
      (slot) => slot.courseId === hoverPreviewNRC.course.id && slot.nrc === hoverPreviewNRC.nrcObj.nrc
    );
    if (!isAlreadySelected) {
      hoverPreviewNRC.nrcObj.schedules.forEach((sch) => {
        previewSlots.push({
          id: `preview-${hoverPreviewNRC.course.id}-${sch.day}-${sch.startTime}`,
          courseName: hoverPreviewNRC.course.name,
          color: hoverPreviewNRC.course.color,
          nrc: hoverPreviewNRC.nrcObj.nrc,
          day: sch.day,
          startTime: sch.startTime,
          endTime: sch.endTime,
          classroom: sch.classroom,
          isPreview: true,
        });
      });
    }
  }

  const totalHeight = ROW_H * (TIME_SLOTS.length - 1);

  return (
    <div className="right-panel">
      <div className="schedule-toolbar">
        <h2>
          <Clock size={16} style={{ color: "#818cf8" }} />
          Vista Semanal
        </h2>
        <div className="toolbar-legend">
          <span>
            <span className="legend-dot" style={{ background: "#10b981" }} />
            Seleccionado
          </span>
          <span>
            <span className="legend-dot" style={{ background: "#ef4444" }} />
            Choque
          </span>
          <span>
            <span className="legend-dot" style={{ background: "#818cf8", opacity: 0.6 }} />
            Vista previa
          </span>
        </div>
      </div>

      <div className="schedule-container" ref={containerRef}>
        <div className="calendar-wrapper">
          {/* Time labels column */}
          <div className="time-column">
            <div className="time-header-cell">Hora</div>
            {TIME_SLOTS.slice(0, -1).map((t) => (
              <div key={t} className="time-label">{t}</div>
            ))}
          </div>

          {/* Days area */}
          <div className="days-area">
            {/* Day headers */}
            <div className="days-header-row">
              {DAYS_OF_WEEK.map((day) => (
                <div key={day} className="day-header-cell">{day}</div>
              ))}
            </div>

            {/* Grid body — one column per day */}
            <div className="days-grid" style={{ height: totalHeight }}>
              {DAYS_OF_WEEK.map((day) => {
                const daySlots = flatSlots.filter((s) => s.day === day);
                const dayPreviews = previewSlots.filter((s) => s.day === day);

                return (
                  <div key={day} className="day-col">
                    {/* Hour lines */}
                    <div className="hour-lines">
                      {TIME_SLOTS.slice(0, -1).map((t) => (
                        <div key={t} className="hour-line" />
                      ))}
                    </div>

                    {/* Selected event blocks */}
                    {daySlots.map((slot) => {
                      const isConflict = conflictSlotIds.has(slot.id);
                      return (
                        <div
                          key={slot.id}
                          className={`event-block${isConflict ? " conflict-block" : ""}`}
                          style={{
                            top: getTopPx(slot.startTime),
                            height: getHeightPx(slot.startTime, slot.endTime),
                            backgroundColor: isConflict ? undefined : slot.color,
                          }}
                          title={`${slot.courseName} (NRC ${slot.nrc})  ${slot.startTime}–${slot.endTime}${isConflict ? "  ⚠️ ¡CHOQUE DE HORARIO!" : ""}`}
                        >
                          <div className="event-nrc">
                            <span>NRC {slot.nrc}</span>
                            {isConflict && <AlertTriangle size={10} />}
                          </div>
                          <div className="event-title">{slot.courseName}</div>
                          <div className="event-time">
                            {slot.startTime}–{slot.endTime}
                          </div>
                          {slot.classroom && (
                            <div className="event-classroom">Aula {slot.classroom}</div>
                          )}
                        </div>
                      );
                    })}

                    {/* Preview ghost blocks */}
                    {dayPreviews.map((slot) => (
                      <div
                        key={slot.id}
                        className="event-block preview"
                        style={{
                          top: getTopPx(slot.startTime),
                          height: getHeightPx(slot.startTime, slot.endTime),
                          backgroundColor: slot.color,
                        }}
                      >
                        <div className="event-nrc">Vista previa • {slot.nrc}</div>
                        <div className="event-title">{slot.courseName}</div>
                        <div className="event-time">
                          {slot.startTime}–{slot.endTime}
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
