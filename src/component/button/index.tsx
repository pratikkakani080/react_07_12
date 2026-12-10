import React from "react";

interface Props {
  buttonText?: string;
  buttonWidth?: number;
  buttonColor?: string;
  onButtonClick: () => {};
}

function Button({
  buttonWidth,
  buttonColor,
  buttonText,
  onButtonClick,
}: Props) {
  return (
    <button
      style={{
        width: `${buttonWidth || 100}px`,
        backgroundColor: buttonColor,
        borderRadius: "4px",
      }}
      onClick={() => onButtonClick()}
    >
      {buttonText || "Click me"}
    </button>
  );
}

export default Button;
