function TextInputWithLabel({
  elementId,
  labelText,
  onChange,
  ref,
  value,
  placeholder = "",
  className = "",
  autoFocus = false,
  maxLength,
  error = "",
  showError = true,
}) {
  const errorId = `${elementId}-error`;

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
        maxLength={maxLength}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`form-input h-11 ${
          error
            ? "border-red-700 focus:border-red-700 focus:outline-red-700"
            : ""
        }`}
      />
      {error && showError && (
        <p
          id={errorId}
          role="alert"
          className="text-sm font-medium text-red-700"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export default TextInputWithLabel;
