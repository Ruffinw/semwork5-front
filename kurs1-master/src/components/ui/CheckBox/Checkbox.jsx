import React, {useId} from 'react';
import "./checkBox.css"

const Checkbox = ({title, onChange, value, name}) => {

    const id = useId();


    return (
        <div>
            <input name={name} onChange={onChange} checked={value} value={value} className={"ui-checkbox"} id={id} type={"checkbox"}/>
            <label htmlFor={id}>{title}</label>
        </div>
    );
};

export default Checkbox;