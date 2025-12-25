import React from 'react';
import type { Task } from '../types';
import TaskCard from './TaskCard';

interface TaskBoardProps {
  tasksByStatus: {
    'To Do': Task[];
    'In Progress': Task[];
    'Done': Task[];
  };
  selectedTask: string | null;
  onDragStart: (task: Task) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (status: Task['status']) => void;
  onTaskClick: (taskId: string) => void;
  onTaskDoubleClick: (taskId: string) => void;
  onTaskDelete: (taskId: string) => void;
}

const STATUS_CONFIG = {
  'To Do': { icon: '⚡', title: 'To Do' },
  'In Progress': { icon: '🏃', title: 'In Progress' },
  'Done': { icon: '✓', title: 'Done' }
};

export default function TaskBoard({
  tasksByStatus,
  selectedTask,
  onDragStart,
  onDragOver,
  onDrop,
  onTaskClick,
  onTaskDoubleClick,
  onTaskDelete,
}: TaskBoardProps) {
  return (
    <div className="board-container flex-fill overflow-auto">
      <div className="row g-4">
        {(['To Do', 'In Progress', 'Done'] as const).map((status) => (
          <div key={status} className="col-md-4">
            <div
              className="board-column"
              onDragOver={onDragOver}
              onDrop={() => onDrop(status)}
            >
              <div className="column-header">
                <span className="column-icon">{STATUS_CONFIG[status].icon}</span>
                <h5 className="column-title">{STATUS_CONFIG[status].title}</h5>
              </div>
             <div className="task-grid">
                {tasksByStatus[status].map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    isSelected={selectedTask === task.id}
                    onDragStart={onDragStart}
                    onClick={() => {
                      if (selectedTask === task.id) {
                        onTaskDoubleClick(task.id);
                      } else {
                        onTaskClick(task.id);
                      }
                    }}
                    onDelete={() => onTaskDelete(task.id)}
                  />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}