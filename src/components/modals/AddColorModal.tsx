

interface AddColorModalProps {
  show: boolean;
  hexValue: string;
  isValid: boolean;
  onClose: () => void;
  onSave: () => void;
  onHexChange: (hex: string) => void;
}

export default function AddColorModal({
  show,
  hexValue,
  isValid,
  onClose,
  onSave,
  onHexChange,
}: AddColorModalProps) {
  if (!show) return null;

  return (
    <div className="modal show d-block modal-backdrop-custom" onClick={onClose}>
      <div className="modal-dialog modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Add Color</h5>
            <button type="button" className="btn-close" onClick={onClose} />
          </div>
          <div className="modal-body">
            <div className="mb-3">
              <label className="form-label">Hex Code</label>
              <input
                type="text"
                value={hexValue}
                onChange={(e) => onHexChange(e.target.value)}
                placeholder="#000000"
                className="form-control"
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Preview</label>
              {isValid ? (
                <div className="rounded border color-preview" style={{ backgroundColor: hexValue }} />
              ) : (
                <div className="rounded border bg-light d-flex align-items-center justify-content-center text-muted color-preview">
                  No preview available
                </div>
              )}
            </div>
          </div>
          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button className="btn btn-primary" onClick={onSave} disabled={!isValid}>
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}