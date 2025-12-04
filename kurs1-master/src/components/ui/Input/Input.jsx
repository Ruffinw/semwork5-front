import React from 'react';
import "./input.css"

const Input = ({title, multiple = false, placeholder, name,  full = false, onChange, value}) => {
    return (
        <div className={(full ? "ui-input-wrapper--full " : "") + "ui-input-wrapper"}>
            <div className={"ui-input-label"}>
                {title}
            </div>
            {!multiple && <input className={"ui-input"}
                   name={name}
                   placeholder={placeholder}
                   onChange={onChange}
                   value={value}
            />}
            {
                multiple && <textarea className={"ui-input--multi"}
                    name={name}
                    placeholder={placeholder}
                    onChange={onChange}
                    value={value}
                />
            }
        </div>
    );
};

export default Input;