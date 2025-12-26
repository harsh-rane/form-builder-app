const FieldRenderer = ({
  field,
  value,
  onChange,
  error,
  path = ""
}) => {
  const fieldPath = path ? `${path}.${field.name}` : field.name;

  if (field.type === "group") {
    return (
      <div className="
        border border-white/40
        rounded-2xl
        py-3
        space-y-3
      ">
        <h3 className="text-sm font-semibold text-gray-700 text-center">
            {field.label}
        </h3>

        {field.fields.map((child) => (
          <FieldRenderer
            key={child.name}
            field={child}
            value={value?.[child.name]}
            onChange={onChange}
            error={error?.[child.name]}
            path={fieldPath}
          />
        ))}
      </div>
    );
  }

  return (
    <div>
      {
        field.type === "checkbox" ? (
          <label className="flex items-center space-x-2 cursor-pointer">
           
            <span className="text-sm text-gray-700 font-medium">{field.label}</span>
            <input
                type="checkbox"
                checked={value || false}
                onChange={(e) =>
                    onChange(fieldPath, e.target.checked)
                }
                className="
                    h-4 w-4
                    accent-indigo-500
                    rounded
                "
            />
          </label>
        ) :
        (
            <label className="block mb-1 text-sm font-medium text-gray-700">
        {field.label}
      </label>
        )
      }

      {field.type === "text" && (
        <input
          type="text"
          className="
            w-full
            h-11
            bg-white/70
            border border-gray-300
            rounded-xl
            px-4
            text-sm
            focus:outline-none
            focus:ring-2
            focus:ring-indigo-300
          "
          value={value || ""}
          onChange={(e) =>
            onChange(fieldPath, e.target.value)
          }
        />
      )}

      {field.type === "select" && (
        <select
          className="
            w-full
            h-11
            bg-white/70
            border border-gray-300
            rounded-xl
            px-4
            text-sm
            focus:outline-none
            focus:ring-2
            focus:ring-indigo-300
          "
          value={value || ""}
          onChange={(e) =>
            onChange(fieldPath, e.target.value)
          }
        >
          <option value="">Select</option>
          {field.options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      )}


      {error && (
        <p className="text-red-500 text-xs mt-1">
          {error}
        </p>
      )}
    </div>
  );
};

export default FieldRenderer;
