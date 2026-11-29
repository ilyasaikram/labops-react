import { useState } from "react";
import FilterBar from "./components/FilterBar";
import PcList from "./components/PcList";

const initialPcs = [
  { id: 1, name: "PC-01", lab: "Lab Komputer 1", status: "Tersedia" },
  { id: 2, name: "PC-02", lab: "Lab Komputer 1", status: "Rusak" },
  { id: 3, name: "PC-03", lab: "Lab Komputer 1", status: "Perbaikan" },
  { id: 4, name: "PC-04", lab: "Lab Komputer 1", status: "Tersedia" },
];

export default function App() {
  const [pcs, setPcs] = useState(initialPcs);
  const [filterStatus, setFilterStatus] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  const handleToggleStatus = (id) => {
    const order = ["Tersedia", "Rusak", "Perbaikan"];
    setPcs((prev) =>
      prev.map((pc) => {
        if (pc.id !== id) return pc;
        const nextStatus = order[(order.indexOf(pc.status) + 1) % order.length];
        return { ...pc, status: nextStatus };
      })
    );
  };

  const filteredPcs = pcs.filter((pc) => {
    const matchStatus = filterStatus === "Semua" || pc.status === filterStatus;
    const matchSearch = pc.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "24px", fontFamily: "sans-serif" }}>
      <h1>LabOps — Monitoring Status PC</h1>
      <FilterBar
        filterStatus={filterStatus}
        onFilterChange={setFilterStatus}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      <PcList pcs={filteredPcs} onToggleStatus={handleToggleStatus} />
    </div>
  );
}