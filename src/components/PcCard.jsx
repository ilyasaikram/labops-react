export default function PcCard({ pc, onToggleStatus }) {
  const statusColor = {
    Tersedia: "#16a34a",
    Rusak: "#dc2626",
    Perbaikan: "#d97706",
  };

  return (
    <div style={{ border: "1px solid #ddd", borderRadius: "8px", padding: "16px", background: "#fff" }}>
      <h3 style={{ margin: "0 0 8px 0" }}>{pc.name}</h3>
      <p style={{ margin: "4px 0", fontSize: "14px", color: "#555" }}>Lab: {pc.lab}</p>
      <p style={{ margin: "4px 0", fontWeight: "bold", color: statusColor[pc.status] }}>
        Status: {pc.status}
      </p>
      <button
        onClick={() => onToggleStatus(pc.id)}
        style={{ marginTop: "10px", padding: "6px 10px", cursor: "pointer" }}
      >
        Ganti Status
      </button>
    </div>
  );
}