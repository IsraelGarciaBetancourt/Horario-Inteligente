import React from "react";
import { Check, User, Clock, AlertTriangle } from "lucide-react";

export default function NRCCard({
  course,
  nrcObj,
  isSelected,
  hasConflict,
  willConflictOnHover,
  onSelect,
  onHoverStart,
  onHoverEnd,
}) {
  const cardClass = [
    "nrc-card",
    isSelected ? "selected" : "",
    hasConflict ? "has-conflict" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={cardClass}
      onClick={() => onSelect(course.id, nrcObj.nrc)}
      onMouseEnter={() => onHoverStart(course, nrcObj)}
      onMouseLeave={onHoverEnd}
    >
      {/* Top row: badges + checkmark */}
      <div className="nrc-card-top">
        <div className="nrc-badges">
          <span className="nrc-badge">NRC {nrcObj.nrc}</span>
          {nrcObj.section && (
            <span className="section-badge">{nrcObj.section}</span>
          )}
          {nrcObj.shift && (
            <span className="shift-badge">{nrcObj.shift}</span>
          )}
        </div>

        <div className={`select-circle ${isSelected ? "checked" : ""}`}>
          {isSelected && <Check size={13} color="#fff" strokeWidth={3} />}
        </div>
      </div>

      {/* Teacher */}
      <div className="nrc-info-row" style={{ marginTop: 5 }}>
        <User size={12} style={{ flexShrink: 0, color: "var(--text-dim)" }} />
        <span className="teacher-name">{nrcObj.teacher || "Docente por asignar"}</span>
      </div>

      {/* Vacancies + modality */}
      <div className="nrc-info-row" style={{ marginTop: 2, gap: 8 }}>
        <span>Vac: <strong>{nrcObj.vacancies ?? "35"}</strong></span>
        <span style={{ color: "var(--text-dim)" }}>·</span>
        <span>{nrcObj.modality || "Física"}</span>
      </div>

      {/* Schedule pills */}
      <div className="schedule-pills">
        {nrcObj.schedules && nrcObj.schedules.length > 0 ? (
          nrcObj.schedules.map((sch, idx) => (
            <div key={idx} className="schedule-pill">
              <div className="pill-time">
                <Clock size={11} style={{ color: "#818cf8", flexShrink: 0 }} />
                <span>
                  {sch.day} {sch.startTime}–{sch.endTime}
                </span>
                {/* Per-session modality badge */}
                {sch.modality && (
                  <span
                    style={{
                      marginLeft: "auto",
                      fontSize: "0.6rem",
                      fontWeight: 700,
                      padding: "1px 5px",
                      borderRadius: 4,
                      background: sch.modality === "Remota"
                        ? "rgba(251,191,36,0.15)"
                        : "rgba(16,185,129,0.12)",
                      color: sch.modality === "Remota" ? "#fbbf24" : "#34d399",
                      border: `1px solid ${sch.modality === "Remota" ? "rgba(251,191,36,0.3)" : "rgba(16,185,129,0.25)"}`,
                      flexShrink: 0,
                    }}
                  >
                    {sch.modality === "Remota" ? "🌐 Meet" : "📍 Física"}
                  </span>
                )}
              </div>
              <div className="pill-meta">
                {sch.classroom && (
                  <span className="pill-classroom">
                    {sch.modality === "Remota" ? "💻 " : "🏛️ "}{sch.classroom}
                  </span>
                )}
                {sch.nrc && sch.nrc !== nrcObj.nrc && (
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "#94a3b8" }}>
                    NRC {sch.nrc}
                  </span>
                )}
              </div>
              {/* Per-session teacher if different */}
              {sch.teacher && sch.teacher !== nrcObj.teacher && (
                <div style={{ fontSize: "0.62rem", color: "var(--text-dim)", marginTop: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  👤 {sch.teacher}
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="schedule-pill" style={{ color: "#f59e0b" }}>
            Horario no especificado
          </div>
        )}
      </div>

      {/* Conflict warnings */}
      {!isSelected && willConflictOnHover && (
        <div className="conflict-warning will-conflict">
          <AlertTriangle size={12} />
          ¡Generará choque al seleccionar!
        </div>
      )}

      {hasConflict && isSelected && (
        <div className="conflict-warning has-conflict">
          <AlertTriangle size={12} />
          ⚠️ CHOQUE DE HORARIO DETECTADO
        </div>
      )}
    </div>
  );
}
