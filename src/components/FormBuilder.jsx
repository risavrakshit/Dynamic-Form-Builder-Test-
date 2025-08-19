import { useState } from "react";

export default function FormBuilder() {
  const [fields, setFields] = useState([]);
  const [formValues, setFormValues] = useState({});
  const [jsonSchema, setJsonSchema] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [dropdownOptions, setDropdownOptions] = useState([]);
  const [currentField, setCurrentField] = useState(null);

  const addField = (type) => {
    if (type === "dropdown") {
      setDropdownOptions([]);
      setCurrentField({ id: Date.now(), type, label: "Dropdown Field", options: [] });
      setShowModal(true);
    } else {
      setFields([...fields, { id: Date.now(), type, label: `${type} field` }]);
    }
  };

  const saveDropdownField = () => {
    if (dropdownOptions.length === 0) {
      alert("Please add at least one option.");
      return;
    }
    setFields([...fields, { ...currentField, options: dropdownOptions }]);
    setShowModal(false);
  };

  const addOption = () => {
    setDropdownOptions([...dropdownOptions, ""]);
  };

  const updateOption = (index, value) => {
    const updated = [...dropdownOptions];
    updated[index] = value;
    setDropdownOptions(updated);
  };

  const removeOption = (index) => {
    const updated = dropdownOptions.filter((_, i) => i !== index);
    setDropdownOptions(updated);
  };

  const handleChange = (id, value) => {
    setFormValues({ ...formValues, [id]: value });
  };

  const loadSchema = () => {
    try {
      const schema = JSON.parse(jsonSchema);
      setFields(schema.fields || []);
    } catch {
      alert("Invalid JSON");
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto bg-white shadow-xl rounded-lg">
      {/* Title */}
      <h2 className="text-3xl font-extrabold mb-6 text-center bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent tracking-wide drop-shadow-lg">
        🚀 Dynamic Form Builder
      </h2>

      {/* Buttons */}
      <div className="flex gap-5 mb-6 justify-center">
        <button
          onClick={() => addField("text")}
          className="px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold rounded-lg shadow-md transition-all"
        >
          + Text
        </button>
        <button
          onClick={() => addField("number")}
          className="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-lg shadow-md transition-all"
        >
          + Number
        </button>
        <button
          onClick={() => addField("date")}
          className="px-4 py-2 bg-gradient-to-r from-purple-500 to-purple-600 text-white font-semibold rounded-lg shadow-md transition-all"
        >
          + Date
        </button>
        <button
          onClick={() => addField("dropdown")}
          className="px-4 py-2 bg-gradient-to-r from-pink-500 to-pink-600 text-white font-semibold rounded-lg shadow-md transition-all"
        >
          + Dropdown
        </button>
      </div>

      {/* JSON Schema Loader */}
      <textarea
  className="w-full min-h-[120px] rounded-xl bg-white/10 backdrop-blur-md border border-white/20 
             p-4 text-gray-800 placeholder-gray-400 shadow-lg 
             focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
             transition-all duration-300 resize-none"
  placeholder='Paste JSON schema here (e.g. {"fields":[{"id":1,"type":"text","label":"Name"}]})'
  value={jsonSchema}
  onChange={(e) => setJsonSchema(e.target.value)}
/>

      <button
        onClick={loadSchema}
        className="mb-6 px-4 py-2 bg-blue-500 text-white font-semibold rounded-lg transition-all shadow-md"
      >
        Load Schema
      </button>

      {/* Dynamic Form */}
      <form className="space-y-5">
        {fields.map((f) => (
          <div key={f.id} className="flex flex-col">
            <label className="font-semibold text-gray-700 mb-1">{f.label}</label>
            {f.type === "dropdown" ? (
              <select
                className="border border-gray-300 rounded-lg p-3 shadow-sm bg-white focus:ring-2 focus:ring-purple-400 focus:outline-none cursor-pointer transition duration-300"
                onChange={(e) => handleChange(f.id, e.target.value)}
              >
                <option value="" disabled selected>
                  -- Select an Option --
                </option>
                {f.options.map((opt, index) => (
                  <option key={index} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type={f.type}
                className="border border-gray-300 rounded-lg p-3 shadow-sm focus:ring-2 focus:ring-purple-400 focus:outline-none"
                onChange={(e) => handleChange(f.id, e.target.value)}
              />
            )}
          </div>
        ))}
      </form>

      {/* Form Data */}
      <h3 className="mt-6 font-bold text-lg">Form Data</h3>
      <pre className="bg-gray-100 p-3 rounded shadow-inner">{JSON.stringify(formValues, null, 2)}</pre>

      {/* Modal for Dropdown Options */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-lg w-[400px] relative">
            <h2 className="text-xl font-bold text-center mb-4">➕ Add Dropdown Options</h2>

            {dropdownOptions.map((opt, index) => (
              <div key={index} className="flex items-center gap-2 mb-3">
                <input
                  type="text"
                  placeholder={`Option ${index + 1}`}
                  value={opt}
                  onChange={(e) => updateOption(index, e.target.value)}
                  className="flex-1 border border-gray-300 rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-blue-400 outline-none"
                />
                <button
                  onClick={() => removeOption(index)}
                  className="px-3 py-1 bg-red-500 text-white rounded-lg shadow"
                >
                  ✕
                </button>
              </div>
            ))}

            <button
              onClick={addOption}
              className="w-full py-2 bg-green-500 text-white rounded-lg shadow-md mb-4"
            >
              ➕ Add Option
            </button>

            <div className="flex justify-between">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-gray-400 text-white rounded-lg shadow"
              >
                Cancel
              </button>
              <button
                onClick={saveDropdownField}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
