import React from 'react'

interface Props {
    buttonText?: string, buttonWidth?: number, buttonColor?: string
}

function Button({ buttonWidth, buttonColor, buttonText }: Props) {
    return (
        <button
            style={{
                width: `${buttonWidth || 100}px`,
                backgroundColor: buttonColor,
                borderRadius: '4px'
            }}
            onClick={() => console.log('clickd')}
        >
            {buttonText || 'Click me'}
        </button>
    )
}

export default Button