
interface DeleteAllModalProps {
  show: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function DeleteAllModal({ show, onClose, onConfirm }: DeleteAllModalProps) {
  if (!show) return null;

  return (
    <div className="modal show d-block modal-backdrop-custom" onClick={onClose}>
      <div className="modal-dialog modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
        <div className="modal-content-custom">
          <div className="modal-header">
            <h5 className="modal-title">Delete All Tasks</h5>
            <button type="button" className="btn-close" onClick={onClose} />
          </div>
          <div className="modal-body">
            <p>Are you sure you want to delete all tasks?</p>
          </div>
          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button className="btn btn-danger" onClick={onConfirm}>
              Delete All
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}