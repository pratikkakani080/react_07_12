import React from "react";

function LabelledInput({
  inputLabel,
  inputId,
  inputName,
  inputPlaceholder,
  inputType,
  inputHandleChange,
  inputHandleKeyDown,
  inputHandleKeyUp,
  inputValue,
  err,
}) {
  const defaultId = inputLabel + "_" + inputName;
  const defaultHandler = () => {};
  return (
    <>
      <label htmlFor={inputId || defaultId}>
        {inputLabel || "Input Label"}
      </label>
      <input
        value={inputValue}
        type={inputType || "text"}
        id={inputId || defaultId}
        name={inputName || defaultId}
        placeholder={inputPlaceholder || "please enter details"}
        onChange={inputHandleChange || defaultHandler}
        onKeyDown={inputHandleKeyDown || defaultHandler}
        onKeyUp={inputHandleKeyUp || defaultHandler}
      />
      <span style={{ fontSize: "10px", color: "red" }}>{err}</span>
    </>
  );
}

export default LabelledInput;
