
import type { ColorOption } from '../types';

interface ConfigurationPageProps {
  colors: ColorOption[];
  onAddColor: () => void;
  onDeleteColor: (colorId: string) => void;
}

export default function ConfigurationPage({ colors, onAddColor, onDeleteColor }: ConfigurationPageProps) {
  return (
    <div className="config-container flex-fill overflow-auto">
      <div className="container">
        <h2 className="mb-4 text-white">Configuration</h2>

        <div className="config-card">
          <h2 className="app-container text-white px-4 py-2 d-inline-block">This is Configuration Page</h2>
          <div className="d-flex justify-content-between align-items-center mb-4">
            
            <h5 className="mb-0" style={{ color: '#38404dff' }}>Color List</h5>
            <button onClick={onAddColor} className="btn btn-primary px-4 py-2 rounded-pill">
              + Add Color
            </button>
          </div>
          <div><br></br></div>
          <div className="row g-4 app-container px-4 py-2">
            {colors.map((color) => (
              <div key={color.id} className="col-md-3 ">
                <div className="config-color-item bg-white">
                  <div className="color-preview" style={{ backgroundColor: color.hex }} />
                  <button onClick={() => onDeleteColor(color.id)} className="color-delete-btn">
                    ✕
                  </button>
                  <p className="text-center mt-3 mb-0 fw-semibold">{color.hex}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}