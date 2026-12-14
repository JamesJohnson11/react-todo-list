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
    <div className={`min-w-0 w-full ${className}`}>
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
        className="form-input"
      />
    </div>
  );
}

export default TextInputWithLabel;
