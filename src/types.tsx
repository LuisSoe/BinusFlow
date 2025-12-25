export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'To Do' | 'In Progress' | 'Done';
  color: string;
}

export interface ColorOption {
  id: string;
  hex: string;
}

export const DEFAULT_COLOR = '#6366f1';
export const DEFAULT_COLORS: ColorOption[] = [
  { id: '1', hex: '#dc3545' },
  { id: '2', hex: '#fd7e14' },
  { id: '3', hex: '#198754' },
  { id: '4', hex: '#0d6efd' },
  { id: '5', hex: '#6f42c1' },
  { id: '6', hex: '#d63384' },
];