import React from "react";
import { AlertOctagon, XCircle } from "lucide-react";

export default function ConflictAlert({ conflicts }) {
  if (!conflicts || conflicts.length === 0) return null;

  return (
    <div className="conflict-alert-bar">
      <div className="conflict-alert-content">
        <AlertOctagon size={20} className="text-red-400 animate-pulse" />
        <div>
          <strong style={{ fontSize: "0.95rem" }}>
            ⚠️ Se han detectado {conflicts.length} choque(s) de horario:
          </strong>
          <ul style={{ margin: "4px 0 0 16px", padding: 0, fontSize: "0.825rem", listStyleType: "disc" }}>
            {conflicts.map((c) => (
              <li key={c.id}>
                <strong>{c.day} ({c.overlapStart} - {c.overlapEnd})</strong>:{" "}
                <span style={{ color: "#ffffff", fontWeight: 600 }}>{c.slotA.courseName}</span> (NRC {c.slotA.nrc}) traslapa con{" "}
                <span style={{ color: "#ffffff", fontWeight: 600 }}>{c.slotB.courseName}</span> (NRC {c.slotB.nrc})
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
