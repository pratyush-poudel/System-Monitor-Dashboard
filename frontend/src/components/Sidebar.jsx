const menuItems = ['Overview', 'Performance', 'Storage', 'Power', 'Settings']

function Sidebar({ activeView, onChangeView }) {
  return (
    <aside className="sidebar">
      <h2 className="sidebar-title">Navigation</h2>
      <nav>
        <ul className="sidebar-menu">
          {menuItems.map((item) => (
            <li key={item}>
              <button
                type="button"
                className={
                  activeView === item ? 'sidebar-item sidebar-item-active' : 'sidebar-item'
                }
                onClick={() => onChangeView(item)}
              >
                {item}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}

export default Sidebar
