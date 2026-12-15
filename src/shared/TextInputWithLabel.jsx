function TextInputWithLabel({
  elementId,
  labelText,
  onChange,
  ref,
  value,
  placeholder = "",
  className = "",
  autoFocus = false,
}) {
  return (
    <div
      className={`flex w-full min-w-0
                  flex-col gap-1.5 ${className}`}
    >
      {labelText && (
        <label htmlFor={elementId} className="form-label">
          {labelText}
        </label>
      )}

      <input
        type="text"
        id={elementId}
        ref={ref}
        onChange={onChange}
        value={value}
        placeholder={placeholder}
        autoFocus={autoFocus}
        className="form-input h-11"
      />
    </div>
  );
}

export default TextInputWithLabel;
