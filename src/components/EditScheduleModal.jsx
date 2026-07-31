import React, { useState } from "react";
import { X, Save, Plus, Trash2, Clock } from "lucide-react";
import { DAYS_OF_WEEK } from "../data/initialData";

export default function EditScheduleModal({ isOpen, onClose, course, nrcObj, onSave }) {
  if (!isOpen || !nrcObj) return null;

  const [schedules, setSchedules] = useState(
    nrcObj.schedules && nrcObj.schedules.length > 0
      ? nrcObj.schedules.map((s) => ({ ...s }))
      : [{ day: "Lunes", startTime: "14:00", endTime: "17:00" }]
  );

  const [teacher, setTeacher] = useState(nrcObj.teacher || "");
  const [shift, setShift] = useState(nrcObj.shift || "Tarde");

  const addScheduleRow = () => {
    setSchedules([
      ...schedules,
      { day: "Miércoles", startTime: "14:00", endTime: "17:00" }
    ]);
  };

  const removeRow = (idx) => {
    setSchedules(schedules.filter((_, i) => i !== idx));
  };

  const updateRow = (idx, field, value) => {
    const updated = [...schedules];
    updated[idx][field] = value;
    setSchedules(updated);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(course.id, nrcObj.nrc, {
      ...nrcObj,
      teacher,
      shift,
      schedules
    });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 500 }}>
        <div className="modal-header">
          <div>
            <h2 style={{ fontSize: "1.1rem", fontWeight: 700 }}>
              Editar Horas: NRC {nrcObj.nrc} ({nrcObj.section})
            </h2>
            <p style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
              Materia: {course.name}
            </p>
          </div>
          <button
            onClick={onClose}
            style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer" }}
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-body">
          <div className="form-group">
            <label className="form-label">Docente</label>
            <input
              type="text"
              className="form-input"
              value={teacher}
              onChange={(e) => setTeacher(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Turno</label>
            <select className="form-select" value={shift} onChange={(e) => setShift(e.target.value)}>
              <option value="Mañana">Mañana</option>
              <option value="Tarde">Tarde</option>
              <option value="Noche">Noche</option>
            </select>
          </div>

          <div className="form-group" style={{ marginTop: 10 }}>
            <div className="flex justify-between items-center mb-2">
              <label className="form-label flex items-center gap-1">
                <Clock size={14} className="text-indigo-400" /> Días y Horas de Clase
              </label>
              <button
                type="button"
                className="btn btn-secondary"
                style={{ padding: "2px 8px", fontSize: "0.75rem" }}
                onClick={addScheduleRow}
              >
                + Día
              </button>
            </div>

            {schedules.map((sch, idx) => (
              <div key={idx} style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr 1fr 30px", gap: 8, marginBottom: 8 }}>
                <select
                  className="form-select"
                  value={sch.day}
                  onChange={(e) => updateRow(idx, "day", e.target.value)}
                >
                  {DAYS_OF_WEEK.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>

                <input
                  type="time"
                  className="form-input"
                  value={sch.startTime}
                  onChange={(e) => updateRow(idx, "startTime", e.target.value)}
                />

                <input
                  type="time"
                  className="form-input"
                  value={sch.endTime}
                  onChange={(e) => updateRow(idx, "endTime", e.target.value)}
                />

                {schedules.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeRow(idx)}
                    style={{ background: "none", border: "none", color: "#f87171", cursor: "pointer" }}
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="modal-footer" style={{ margin: "16px -24px -24px -24px" }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              <Save size={16} />
              <span>Guardar Cambios</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
