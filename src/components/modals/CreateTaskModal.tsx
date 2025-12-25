
import type { Task, ColorOption } from '../../types';

interface CreateTaskModalProps {
  show: boolean;
  newTask: Omit<Task, 'id'>;
  colors: ColorOption[];
  onClose: () => void;
  onSave: () => void;
  onTaskChange: (task: Omit<Task, 'id'>) => void;
}

export default function CreateTaskModal({
  show,
  newTask,
  colors,
  onClose,
  onSave,
  onTaskChange,
}: CreateTaskModalProps) {
  if (!show) return null;

  return (
    <div className="modal-backdrop-custom" onClick={onClose}>
      <div className="modal-content-custom" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header border-0 pb-0">
          <h5 className="modal-title fw-bold">Create New Task</h5>
          <button type="button" className="btn-close" onClick={onClose} />
        </div>
        <div className="modal-body">
          <div className="mb-3">
            <label className="form-label fw-semibold">Title</label>
            <input
              type="text"
              value={newTask.title}
              onChange={(e) => onTaskChange({ ...newTask, title: e.target.value })}
              className="form-control rounded-pill"
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Description</label>
            <textarea
              value={newTask.description}
              onChange={(e) => onTaskChange({ ...newTask, description: e.target.value })}
              className="form-control rounded-3"
              rows={3}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Status</label>
            <select
              value={newTask.status}
              onChange={(e) => onTaskChange({ ...newTask, status: e.target.value as Task['status'] })}
              className="form-select rounded-pill"
            >
              <option>To Do</option>
              <option>In Progress</option>
              <option>Done</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Color</label>
            <div className="d-flex gap-3 flex-wrap justify-content-center mt-3">
              {colors.map((color) => (
                <button
                  key={color.id}
                  onClick={() => onTaskChange({ ...newTask, color: color.hex })}
                  className={`color-picker-button ${newTask.color === color.hex ? 'selected' : ''}`}
                  style={{ 
                    backgroundColor: color.hex,
                    border: newTask.color === color.hex ? '4px solid #000' : '2px solid #ddd'
                  }}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="modal-footer border-0">
          <button className="btn btn-secondary rounded-pill px-4" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-primary rounded-pill px-4" onClick={onSave}>
            Save
          </button>
        </div>
      </div>
    </div>
  );}