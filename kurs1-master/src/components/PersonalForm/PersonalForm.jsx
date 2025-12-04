import React, {useState} from 'react';
import "./personalForm.css"

const PersonalForm = ({title, value, description, children, setOpen, isOpen}) => {


    const handleOpen = () => {
        setOpen(!isOpen)
    }

    return (
        <div className={"personal-content__form"}>
            {
                !isOpen && (
                    <div className={"personal-content__top"}>
                        <div className={"personal-content__form-header"}>
                            <h1 className={"personal-content__form-title"}>{title}</h1>
                            <p className={"personal-content__form-value"}>{value}</p>
                        </div>
                        <div onClick={handleOpen} className={"personal-content__form-btn"}>
                            Редактировать
                        </div>
                    </div>
                )
            }
            {
                isOpen && (<>
                    <div className={"personal-content__top"}>
                        <div className={"personal-content__form-header"}>
                            <h1 className={"personal-content__form-title"}>{title}</h1>
                            <p className={"personal-content__form-desc"}>{description}</p>
                        </div>
                        <div onClick={handleOpen} className={"personal-content__form-btn"}>
                            Отменить
                        </div>
                    </div>
                    <div>
                        {children}
                    </div>
                </>)
            }
        </div>
    );
};

export default PersonalForm;