import React, {useState} from 'react';
import arrowUp from "../../../assets/arrowUp.svg";
import "./select.css"

const Select = ({title, onChange, value, data}) => {

    const [isOpen, setOpen] = useState(false)

    const handleChoose = (chosen) => {
        setOpen(false);
        onChange(chosen)
    }

    const handleOpen = () => {
        setOpen(!isOpen)
    }

    return (
        <div className={"ui-select"}>
            <div onClick={handleOpen} className={"ui-select__btn-wrapper"}>
                <p>{value === -1 || !data ? title : data[value]}</p>
                <img className={"ui-select__img" + (isOpen ? "--active" : "")} width={"16px"} height={"16px"}
                     src={arrowUp} alt={"arrowUp"}/>
            </div>
            {
                isOpen && (
                    <div className={"ui-select__content"}>
                        {
                            data && data.map((elem, index) => (
                                    <div key={index} onClick={
                                        e => handleChoose(index)
                                    } className={(index === value ? "ui-select__item--active" : "") + " ui-select__item"}>
                                        {elem}
                                    </div>
                                )
                            )
                        }
                    </div>
                )
            }
        </div>
    );
};

export default Select;