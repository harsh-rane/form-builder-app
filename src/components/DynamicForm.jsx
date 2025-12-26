import { useState } from "react";
import FieldRenderer from "./FieldRenderer";

const DynamicForm = ({ schema }) => {
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);
  const [dynamicSchema, setDynamicSchema] = useState(schema);

  const setValueByPath = (obj, path, value) => {
    const keys = path.split(".");
    let temp = obj;

    keys.forEach((key, index) => {
      if (index === keys.length - 1) {
        temp[key] = value;
      } else {
        temp[key] = temp[key] || {};
        temp = temp[key];
      }
    });

    return { ...obj };
  };

  const handleChange = (path, value) => {
    setFormData((prev) =>
      setValueByPath({ ...prev }, path, value)
    );
  };

  const validateFields = (schema, data, path = "") => {
    let newErrors = {};

    schema.forEach((field) => {
      const fieldPath = path ? `${path}.${field.name}` : field.name;
      const value = fieldPath
        .split(".")
        .reduce((o, k) => o?.[k], data);

      if (field.type === "group") {
        const groupErrors = validateFields(
          field.fields,
          data,
          fieldPath
        );
        if (Object.keys(groupErrors).length) {
          newErrors[field.name] = groupErrors;
        }
      } else if (field.required && !value) {
        newErrors[field.name] = `${field.label} is required`;
      }
    });

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateFields(dynamicSchema, formData);

    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    await setSubmittedData(formData);
    window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth",
    });

  };

  const handleClear = async () => {
    setFormData({});
    setErrors({});
    setSubmittedData(null);
    setDynamicSchema(schema);
    window.scrollTo({
        top: 0,
        behavior: "smooth",
    });
  };

  const addNewField = () => {
    setDynamicSchema([
      ...dynamicSchema,
      {
        name: `New field${dynamicSchema.length}`,
        label: `New field${" "}${dynamicSchema.length}`,
        type: "text",
        required: false
      }
    ]);
  };

  return (
  <div className="w-full max-w-130 space-y-6">
    
    {/* FORM CARD */}
    <div
      className="
        backdrop-blur-xl
        bg-white/60
        border border-white/30
        rounded-3xl
        shadow-2xl
        px-8
        py-6
      "
    >
      <h1 className="text-2xl font-semibold text-gray-800 text-center mb-5">
        Dynamic Form Builder
      </h1>

      <form onSubmit={handleSubmit} className="space-y-3">
        {dynamicSchema.map((field) => (
          <FieldRenderer
            key={field.name}
            field={field}
            value={formData[field.name]}
            onChange={handleChange}
            error={errors[field.name]}
          />
        ))}

        {/* BUTTONS */}
        <div className="flex gap-3">
          <button
            type="submit"
            className="
              flex-1
              bg-linear-to-r
              from-[#8B5CF6]
              to-[#6366F1]
              text-white
              py-2
              rounded-xl
              font-medium
              shadow-md
              hover:opacity-90
            "
          >
            Submit
          </button>

          <button
            type="button"
            onClick={handleClear}
            className="
              flex-1
              bg-white/70
              border border-gray-300
              py-2
              rounded-xl
              font-medium
              text-gray-700
            "
          >
            Clear
          </button>
        </div>

        <button
          type="button"
          onClick={addNewField}
          className="
            w-full
            mt-3
            bg-linear-to-r
            from-[#34D399]
            to-[#60A5FA]
            text-white
            py-2
            rounded-xl
            font-medium
            shadow-md
            hover:opacity-90
          "
        >
          Add New Field
        </button>
      </form>
    </div>

    {/* SUBMITTED DATA CARD */}
    {submittedData && (
      <div
        className="
          backdrop-blur-xl
          bg-white/60
          border border-white/30
          rounded-3xl
          shadow-xl
          px-6
          py-4
        "
      >
        <h3 className="font-semibold text-gray-800 mb-3">
          Submitted Data
        </h3>
        <pre className="text-sm text-gray-700 overflow-auto">
          {JSON.stringify(submittedData, null, 2)}
        </pre>
      </div>
    )}

  </div>
);

};

export default DynamicForm;
