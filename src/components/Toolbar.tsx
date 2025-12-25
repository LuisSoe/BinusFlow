
interface ToolbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onCreateTask: () => void;
  onDeleteAll: () => void;
}

export default function Toolbar({ searchQuery, onSearchChange, onCreateTask, onDeleteAll }: ToolbarProps) {
  return (
    <div className="toolbar d-flex align-items-center gap-3">
      <div className="search-container">
        <input
          type="text"
          placeholder="Search..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="search-input"
        />
      </div>

      <button onClick={onCreateTask} className="toolbar-button btn-add">
        +
      </button>

      <button onClick={onDeleteAll} className="toolbar-button btn-delete">
        🗑️
      </button>
    </div>
  );
}