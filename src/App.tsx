import React, { useState } from 'react';
import {  DEFAULT_COLOR, DEFAULT_COLORS } from './types';
import type {  Task, ColorOption, } from './types';
import Sidebar from './components/Sidebar';
import Toolbar from './components/Toolbar';
import TaskBoard from './components/TaskBoard';
import ConfigurationPage from './components/ConfigurationPage';
import CreateTaskModal from './components/modals/CreateTaskModal';
import ViewTaskModal from './components/modals/ViewTaskModal';
import DeleteTaskModal from './components/modals/DeleteTaskModal';
import DeleteAllModal from './components/modals/DeleteAllModal';
import AddColorModal from './components/modals/AddColorModal';
import './App.css';

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [colors, setColors] = useState<ColorOption[]>(DEFAULT_COLORS);
  const [sidebarExpanded, setSidebarExpanded] = useState(true);
  const [currentPage, setCurrentPage] = useState<'dashboard' | 'config'>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTask, setSelectedTask] = useState<string | null>(null);
  const [draggedTask, setDraggedTask] = useState<Task | null>(null);

  // Modals
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showDeleteAllModal, setShowDeleteAllModal] = useState(false);
  const [showDeleteTaskModal, setShowDeleteTaskModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showAddColorModal, setShowAddColorModal] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState<string | null>(null);

  // Form states
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    status: 'To Do' as Task['status'],
    color: DEFAULT_COLOR,
  });
  const [newColorHex, setNewColorHex] = useState('');

  const isValidHex = (hex: string) => /^#[0-9A-Fa-f]{6}$/.test(hex);

  const filteredTasks = tasks.filter(
    (task) =>
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const tasksByStatus = {
    'To Do': filteredTasks.filter((t) => t.status === 'To Do'),
    'In Progress': filteredTasks.filter((t) => t.status === 'In Progress'),
    Done: filteredTasks.filter((t) => t.status === 'Done'),
  };

  const handleCreateTask = () => {
    if (!newTask.title.trim()) return;

    const task: Task = {
      id: Date.now().toString(),
      ...newTask,
    };

    setTasks([...tasks, task]);
    setNewTask({ title: '', description: '', status: 'To Do', color: DEFAULT_COLOR });
    setShowCreateModal(false);
  };

  const handleDeleteTask = (id: string) => {
    setTasks(tasks.filter((t) => t.id !== id));
    setSelectedTask(null);
    setShowDeleteTaskModal(false);
    setTaskToDelete(null);
  };

  const handleDeleteAll = () => {
    setTasks([]);
    setShowDeleteAllModal(false);
  };

  const handleAddColor = () => {
    if (!isValidHex(newColorHex)) return;

    const newColor: ColorOption = {
      id: Date.now().toString(),
      hex: newColorHex,
    };

    setColors([...colors, newColor]);
    setNewColorHex('');
    setShowAddColorModal(false);
  };

  const handleDeleteColor = (colorId: string) => {
    const colorToDelete = colors.find((c) => c.id === colorId);
    if (!colorToDelete) return;

    setColors(colors.filter((c) => c.id !== colorId));
    setTasks(
      tasks.map((task) =>
        task.color === colorToDelete.hex ? { ...task, color: DEFAULT_COLOR } : task
      )
    );
  };

  const handleDragStart = (task: Task) => {
    setDraggedTask(task);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (status: Task['status']) => {
    if (!draggedTask) return;

    setTasks(tasks.map((task) => (task.id === draggedTask.id ? { ...task, status } : task)));
    setDraggedTask(null);
  };

  const openViewModal = (taskId: string) => {
    setSelectedTask(taskId);
    setShowViewModal(true);
  };

  const openDeleteModal = (taskId: string) => {
    setTaskToDelete(taskId);
    setShowDeleteTaskModal(true);
  };

  const selectedTaskData = tasks.find((t) => t.id === selectedTask);

  return (
    <div className="d-flex vh-100 app-container">
      <Sidebar
        expanded={sidebarExpanded}
        currentPage={currentPage}
        onToggle={() => setSidebarExpanded(!sidebarExpanded)}
        onPageChange={setCurrentPage}
      />

      <div className="flex-fill d-flex flex-column">
        {currentPage === 'dashboard' ? (
          <>
            <Toolbar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onCreateTask={() => setShowCreateModal(true)}
              onDeleteAll={() => setShowDeleteAllModal(true)}
            />
            <TaskBoard
              tasksByStatus={tasksByStatus}
              selectedTask={selectedTask}
              onDragStart={handleDragStart}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onTaskClick={setSelectedTask}
              onTaskDoubleClick={openViewModal}
              onTaskDelete={openDeleteModal}
            />
          </>
        ) : (
          <ConfigurationPage
            colors={colors}
            onAddColor={() => setShowAddColorModal(true)}
            onDeleteColor={handleDeleteColor}
          />
        )}
      </div>

      <CreateTaskModal
        show={showCreateModal}
        newTask={newTask}
        colors={colors}
        onClose={() => setShowCreateModal(false)}
        onSave={handleCreateTask}
        onTaskChange={setNewTask}
      />

      <ViewTaskModal
        show={showViewModal}
        task={selectedTaskData}
        onClose={() => setShowViewModal(false)}
      />

      <DeleteTaskModal
        show={showDeleteTaskModal && !!taskToDelete}
        onClose={() => {
          setShowDeleteTaskModal(false);
          setTaskToDelete(null);
        }}
        onConfirm={() => taskToDelete && handleDeleteTask(taskToDelete)}
      />

      <DeleteAllModal
        show={showDeleteAllModal}
        onClose={() => setShowDeleteAllModal(false)}
        onConfirm={handleDeleteAll}
      />

      <AddColorModal
        show={showAddColorModal}
        hexValue={newColorHex}
        isValid={isValidHex(newColorHex)}
        onClose={() => {
          setShowAddColorModal(false);
          setNewColorHex('');
        }}
        onSave={handleAddColor}
        onHexChange={setNewColorHex}
      />
    </div>
  );
}