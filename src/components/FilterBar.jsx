export default function FilterBar({ filterStatus, onFilterChange, searchQuery, onSearchChange }) {
  const statuses = ["Semua", "Tersedia", "Rusak", "Perbaikan"];

  return (
    <div style={{ display: "flex", gap: "12px", marginBottom: "20px", flexWrap: "wrap" }}>
      <input
        type="text"
        placeholder="Cari nomor PC (misal: PC-01)..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        style={{ padding: "8px", borderRadius: "6px", border: "1px solid #ccc" }}
      />
      <div style={{ display: "flex", gap: "8px" }}>
        {statuses.map((status) => (
          <button
            key={status}
            onClick={() => onFilterChange(status)}
            style={{
              padding: "8px 12px",
              borderRadius: "6px",
              border: "none",
              cursor: "pointer",
              backgroundColor: filterStatus === status ? "#2563eb" : "#e5e7eb",
              color: filterStatus === status ? "#fff" : "#111",
            }}
          >
            {status}
          </button>
        ))}
      </div>
    </div>
  );
}