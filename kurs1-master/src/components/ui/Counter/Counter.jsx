import React, {useEffect, useState} from 'react';
import removeImage from "../../../assets/remove.svg";
import addImage from "../../../assets/add.svg";
import "./counter.css"

const Counter = ({title, desc, onChange, value}) => {
    const [counter, setCounter] = useState(value);

    const handleCounter = (num) => {
        if(counter + num >= 0) {
            setCounter(counter + num);
        }
    }

    useEffect(() => {
        onChange(counter)
    }, [counter, ]);

    return (
        <div className={"ui-counter"}>
            <div className={"ui-counter__header"}>
                <div className={"hotels-manager-add__guests-title"}>
                    {title}
                </div>
                {
                    desc && (
                        <p className={"ui-counter__description"}>
                            {desc}
                        </p>
                    )
                }
            </div>
            <div className={"ui-counter__add-btn"}>
            <div onClick={e => handleCounter(-1)} className={"ui-counter__btn"}>
                    <img className={"ui-counter__btn-img"} src={removeImage}
                         alt={"minus"}/>
                </div>
                <p className={"ui-counter__counter"}>
                    {counter}
                </p>
                <div onClick={e => handleCounter(1)} className={"ui-counter__btn"}>
                    <img className={"ui-counter__btn-img"} src={addImage}
                         alt={"plus"}/>
                </div>
            </div>
        </div>
    );
};

export default Counter;