import { useState } from "react";
import FormBuilder from "./components/FormBuilder";
import DataTable from "./components/DataTable";

export default function App() {
  const [tab, setTab] = useState("form");

  return (
    <div className="p-6">
      <div className="flex gap-4 mb-6">
        <button
          className={`px-4 py-2 rounded ${tab === "form" ? "bg-blue-500 text-white" : "bg-gray-200"}`}
          onClick={() => setTab("form")}
        >
          Dynamic Form Builder
        </button>
        <button
          className={`px-4 py-2 rounded ${tab === "table" ? "bg-blue-500 text-white" : "bg-gray-200"}`}
          onClick={() => setTab("table")}
        >
          Data Grid
        </button>
      </div>

      {tab === "form" ? <FormBuilder /> : <DataTable />}
    </div>
  );
}
