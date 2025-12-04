import React from 'react';
import "./propertiesGuestCard.css"
import Counter from "../ui/Counter/Counter";

const PropertiesGuestCard = ({value, setValue, title, desc}) => {
    return (
        <div className={"properties-guest-card"}>
            <div className={"properties-guest-card__info"}>
                <h1 className={"properties-guest-card__title"}>{title}</h1>
                <p className={"properties-guest-card__desc"}>{desc}</p>
            </div>
            <Counter value={value} onChange={setValue}/>
        </div>
    );
};

export default PropertiesGuestCard;

