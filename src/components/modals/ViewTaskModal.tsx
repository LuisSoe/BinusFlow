
import type { Task } from '../../types';

interface ViewTaskModalProps {
  show: boolean;
  task: Task | undefined;
  onClose: () => void;
}

export default function ViewTaskModal({ show, task, onClose }: ViewTaskModalProps) {
  if (!show || !task) return null;

  return (
    <div className="modal show d-block modal-backdrop-custom" onClick={onClose}>
      <div className="modal-dialog modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">View Task</h5>
            <button type="button" className="btn-close" onClick={onClose} />
          </div>
          <div className="modal-body">
            <div className="mb-3">
              <label className="form-label text-muted">Title</label>
              <div className="p-2 bg-light rounded">{task.title}</div>
            </div>

            <div className="mb-3">
              <label className="form-label text-muted">Description</label>
              <div className="p-2 bg-light rounded" style={{ minHeight: '80px' }}>
                {task.description}
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label text-muted">Status</label>
              <div className="p-2 bg-light rounded">{task.status}</div>
            </div>

            <div className="mb-3">
              <label className="form-label text-muted">Color</label>
              <div className="d-flex align-items-center gap-2">
                <div
                  className="rounded border"
                  style={{ width: '50px', height: '50px', backgroundColor: task.color }}
                />
                <span className="text-muted">{task.color}</span>
              </div>
            </div>
          </div>
          <div className="modal-footer">
            <button className="btn btn-secondary w-100" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}