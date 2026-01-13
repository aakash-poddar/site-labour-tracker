export default function Sidebar({ open, setPage }) {
  return (
    <div className={`sidebar ${open ? "open" : ""}`}>
      <h3>Menu</h3>

      <button onClick={() => setPage("form")}>
        ➕ Labour Form
      </button>

      <button onClick={() => setPage("view")}>
        📋 View Details
      </button>

       </div>
  );
}
