
interface SidebarProps {
  expanded: boolean;
  currentPage: 'dashboard' | 'config';
  onToggle: () => void;
  onPageChange: (page: 'dashboard' | 'config') => void;
}

export default function Sidebar({ expanded, currentPage, onToggle, onPageChange }: SidebarProps) {
  return (
    <div className={`sidebar ${expanded ? 'sidebar-expanded' : 'sidebar-collapsed'}`}>
      <button onClick={onToggle} className="sidebar-toggle d-block">
        {(expanded && '←')|| '→'}
      </button>
      <div className="sidebar-header">
        <span className="sidebar-logo">📊</span>
        {expanded && <h1 className="sidebar-title">BinusFlow</h1>}
        
       
      </div>


      <div className="sidebar-menu">
        <button
          onClick={() => onPageChange('dashboard')}
          className={`sidebar-menu-item ${currentPage === 'dashboard' ? 'active' : ''}`}
        >
          <span className="sidebar-icon">🏠</span>
          {expanded && <span>Dashboard</span>}
        </button>

        <button
          onClick={() => onPageChange('config')}
          className={`sidebar-menu-item ${currentPage === 'config' ? 'active' : ''}`}
        >
          <span className="sidebar-icon">⚙️</span>
          {expanded && <span>Configuration</span>}
        </button>
      </div>
    </div>
  );
}