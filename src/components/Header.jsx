import React from "react";
import { 
  Calendar, 
  Trash2, 
  Download, 
  AlertTriangle, 
  CheckCircle2
} from "lucide-react";

export default function Header({
  selectedCount,
  totalCoursesCount,
  conflictCount,
  onClearSelection,
  onExportImage
}) {
  return (
    <header className="app-header">
      <div className="brand">
        <div className="brand-icon">
          <Calendar size={22} color="#ffffff" />
        </div>
        <div>
          <h1 className="brand-title">Armador de Horario</h1>
          <p className="brand-subtitle">Planificación inteligente de clases con detector de choques</p>
        </div>
      </div>

      <div className="header-stats">
        <div className="stat-chip">
          <CheckCircle2 size={16} className="text-emerald-400" />
          <span>Cursos seleccionados: <strong>{selectedCount} / {totalCoursesCount}</strong></span>
        </div>

        {conflictCount > 0 ? (
          <div className="stat-chip conflict">
            <AlertTriangle size={16} />
            <span><strong>{conflictCount} choque(s) de horario</strong></span>
          </div>
        ) : (
          <div className="stat-chip" style={{ color: "#34d399" }}>
            <span>Horario Sin Choques ✨</span>
          </div>
        )}
      </div>

      <div className="header-actions">
        {selectedCount > 0 && (
          <button className="btn btn-secondary" onClick={onClearSelection} title="Limpiar todo el horario seleccionado">
            <Trash2 size={16} />
            <span>Limpiar Selección</span>
          </button>
        )}

        <button className="btn btn-primary" onClick={onExportImage} title="Exportar horario en imagen PNG">
          <Download size={16} />
          <span>Exportar Imagen</span>
        </button>
      </div>
    </header>
  );
}
