import React from 'react';
import template from "../../assets/template.jpg"
import "./propertyCard.css"
import {getPropertyImage} from "../../utils/images";
import {useNavigate} from "react-router-dom";

const PropertyCard = ({data}) => {
    const navigate = useNavigate();
    const handleClick = () => {
        navigate("/properties/" + data.id);
    }

    const transactionTypeText = data.transactionType === "Rent" ? "Аренда" : "Продажа";
    const priceText = data.transactionType === "Rent" ? "/месяц" : "";

    return (
        <div onClick={handleClick} className={"property-card"}>
            <img src={getPropertyImage(data.images[0]?.imageURL)} alt={"photo of property"} className={"property-card__photo"}/>
            <div className={"property-card__info"}>
                <div className={"property-card__info-desc"}>
                    <h1 className={"property-card__title"}>{data.name}</h1>
                    <p className={"property-card__geo"}>{data.city}, {data.country}</p>
                    <p className={"property-card__dates"}>{transactionTypeText} • {data.area} м² • {data.rooms} комн.</p>

                </div>
                <div className={"property-card__info-price"}>
                    <p className={"property-card__price"}>
                        <span className={"property-card__price--bold"}>{data.price} BYN</span>
                        {priceText}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default PropertyCard;

