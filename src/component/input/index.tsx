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
  inputValue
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
    </>
  );
}

export default LabelledInput;
