import PcCard from "./PcCard";

export default function PcList({ pcs, onToggleStatus }) {
  if (pcs.length === 0) {
    return <p>Tidak ada PC yang sesuai dengan filter.</p>;
  }

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "16px" }}>
      {pcs.map((pc) => (
        <PcCard key={pc.id} pc={pc} onToggleStatus={onToggleStatus} />
      ))}
    </div>
  );
}