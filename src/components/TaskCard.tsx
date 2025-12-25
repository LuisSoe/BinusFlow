import type { Task } from '../types';

interface TaskCardProps {
  task: Task;
  isSelected: boolean;
  onDragStart: (task: Task) => void;
  onClick: () => void;
  onDelete: () => void;
}

export default function TaskCard({ task, isSelected, onDragStart, onClick, onDelete }: TaskCardProps) {
  return (
    <div
      draggable
      onDragStart={() => onDragStart(task)}
      className={`task-card ${isSelected ? 'task-card-selected' : ''} `}
      style={{ backgroundColor: task.color }}
      onClick={onClick}
    >
      {isSelected && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="task-delete-btn"
        >
          ●
        </button>
      )}
      <h6 className="task-title">{task.title}</h6>
      <p className="task-description mb-0">{task.description}</p>
    </div>
  );
}