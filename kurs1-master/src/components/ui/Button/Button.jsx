import React from 'react';
import "./button.css"

const Button = (props) => {
    return (
        <button {...props} className={"ui-btn"}>
            {props.children}
        </button>
    );
};

export default Button;