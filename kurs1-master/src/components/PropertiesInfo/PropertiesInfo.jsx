import React from 'react';
import "./propertiesInfo.css";
import key from "../../assets/key.svg"
import work from "../../assets/work.svg"
import water from "../../assets/landscape.svg"
import noMoney from "../../assets/no-money.svg"
import pet from "../../assets/pet.svg"
import transfer from "../../assets/transfer.svg"
import viewToSea from "../../assets/viewToSea.svg"
import viewToMount from "../../assets/viewToMount.svg"
import allIncluded from "../../assets/allIncluded.svg"
import sauna from "../../assets/sauna.svg"
import fastWifi from "../../assets/fastWifi.svg"
import exitToBeach from "../../assets/exitToBeach.svg"
import cameras from "../../assets/cameras.svg"
import kitchen from "../../assets/kitchen.svg"
import parking from "../../assets/parking.svg"
import {useParams} from "react-router-dom";
import useFetch from "../../hooks/useFetch";


const PropertiesInfo = ({data}) => {


    const isAnyAdvantage = () => {
        const {hasParking, hasElevator, hasBalcony, hasFurniture, hasAppliances, hasInternet, hasSecurity} = data;
        return hasParking || hasElevator || hasBalcony || hasFurniture || hasAppliances || hasInternet || hasSecurity;
    }

    return (
        <div className={"properties-info"}>
            <div className={"properties-info__header"}>
                <h1 className={"properties-info__header-title"}>{data.fullName}</h1>
                <p className={"properties-info__header-description"}>
                    {data.area} м² · {data.rooms} комнат · {data.bedrooms} спален · {data.bathrooms} ванных
                    {data.floor && ` · ${data.floor} этаж`}
                    {data.totalFloors && ` из ${data.totalFloors}`}
                </p>
                <p className={"properties-info__header-type"}>
                    Тип: {data.propertyType === "Apartment" ? "Квартира" : 
                          data.propertyType === "House" ? "Дом" : 
                          data.propertyType === "Commercial" ? "Коммерческая" : "Земельный участок"} · 
                    {data.transactionType === "Rent" ? "Аренда" : "Продажа"}
                </p>
            </div>
            <div className={"properties-info__owner"}>
                <div className={"properties-info__owner-avatar"}>

                </div>
                <div className={"properties-info__owner-info"}>
                    <h2 className={"properties-info__owner-name"}>Владелец: {data.owner.personalInfo.firstName + " " +
                    data.owner.personalInfo.lastName} </h2>
                    <p className={"properties-info__owner-experience"}>Владелец недвижимости</p>
                </div>
            </div>
            {
                isAnyAdvantage() && (
                    <div className={"properties-info__advantages"}>
                        {
                            data.hasParking && (
                                <div className={"properties-info__advantage"}>
                                    <img className={"properties-info__advantage-icon"} width={"24px"} height={"24px"} alt={"icon"}
                                         src={parking}></img>
                                    <div className={"properties-info__advantage-info"}>
                                        <h1 className={"properties-info__advantage-title"}>Парковка</h1>
                                        <p className={"properties-info__advantage-description"}>На территории есть парковочные места.</p>
                                    </div>
                                </div>
                            )
                        }
                        {
                            data.hasElevator && (
                                <div className={"properties-info__advantage"}>
                                    <img className={"properties-info__advantage-icon"} width={"24px"} height={"24px"} alt={"icon"}
                                         src={key}></img>
                                    <div className={"properties-info__advantage-info"}>
                                        <h1 className={"properties-info__advantage-title"}>Лифт</h1>
                                        <p className={"properties-info__advantage-description"}>В здании есть лифт.</p>
                                    </div>
                                </div>
                            )
                        }
                        {
                            data.hasBalcony && (
                                <div className={"properties-info__advantage"}>
                                    <img className={"properties-info__advantage-icon"} width={"24px"} height={"24px"} alt={"icon"}
                                         src={water}></img>
                                    <div className={"properties-info__advantage-info"}>
                                        <h1 className={"properties-info__advantage-title"}>Балкон</h1>
                                        <p className={"properties-info__advantage-description"}>В недвижимости есть балкон.</p>
                                    </div>
                                </div>
                            )
                        }
                        {
                            data.hasFurniture && (
                                <div className={"properties-info__advantage"}>
                                    <img className={"properties-info__advantage-icon"} width={"24px"} height={"24px"} alt={"icon"}
                                         src={work}></img>
                                    <div className={"properties-info__advantage-info"}>
                                        <h1 className={"properties-info__advantage-title"}>Мебель</h1>
                                        <p className={"properties-info__advantage-description"}>Недвижимость полностью меблирована.</p>
                                    </div>
                                </div>
                            )
                        }
                        {
                            data.hasAppliances && (
                                <div className={"properties-info__advantage"}>
                                    <img className={"properties-info__advantage-icon"} width={"24px"} height={"24px"} alt={"icon"}
                                         src={kitchen}></img>
                                    <div className={"properties-info__advantage-info"}>
                                        <h1 className={"properties-info__advantage-title"}>Бытовая техника</h1>
                                        <p className={"properties-info__advantage-description"}>Вся необходимая бытовая техника в наличии.</p>
                                    </div>
                                </div>
                            )
                        }
                        {
                            data.hasInternet && (
                                <div className={"properties-info__advantage"}>
                                    <img className={"properties-info__advantage-icon"} width={"24px"} height={"24px"} alt={"icon"}
                                         src={fastWifi}></img>
                                    <div className={"properties-info__advantage-info"}>
                                        <h1 className={"properties-info__advantage-title"}>Интернет</h1>
                                        <p className={"properties-info__advantage-description"}>Высокоскоростной интернет подключен.</p>
                                    </div>
                                </div>
                            )
                        }
                        {
                            data.hasSecurity && (
                                <div className={"properties-info__advantage"}>
                                    <img className={"properties-info__advantage-icon"} width={"24px"} height={"24px"} alt={"icon"}
                                         src={cameras}></img>
                                    <div className={"properties-info__advantage-info"}>
                                        <h1 className={"properties-info__advantage-title"}>Охрана</h1>
                                        <p className={"properties-info__advantage-description"}>Охраняемая территория.</p>
                                    </div>
                                </div>
                            )
                        }
                    </div>
                )
            }
            <div className={"properties-info__info"}>
                <div className={"properties-info__info-text"}>
                    {
                        data.description
                    }
                </div>
            </div>
            {
                isAnyAdvantage() && (
                    <div className={"properties-info__conveniences"}>
                        <h2 className={"properties-info__conveniences-title"}>Удобства</h2>
                        <div className={"properties-info__conveniences-content"}>
                            {
                                data.hasParking && (
                                    <div className={"properties-info__conveniences-card"}>
                                        <img width={24} height={24} src={parking} alt={"convenience"}/>
                                        <p>
                                            Парковка
                                        </p>
                                    </div>
                                )
                            }
                            {
                                data.hasElevator && (
                                    <div className={"properties-info__conveniences-card"}>
                                        <img width={24} height={24} src={key} alt={"convenience"}/>
                                        <p>
                                            Лифт
                                        </p>
                                    </div>
                                )
                            }
                            {
                                data.hasBalcony && (
                                    <div className={"properties-info__conveniences-card"}>
                                        <img width={24} height={24} src={water} alt={"convenience"}/>
                                        <p>
                                            Балкон
                                        </p>
                                    </div>
                                )
                            }
                            {
                                data.hasFurniture && (
                                    <div className={"properties-info__conveniences-card"}>
                                        <img width={24} height={24} src={work} alt={"convenience"}/>
                                        <p>
                                            Мебель
                                        </p>
                                    </div>
                                )
                            }
                            {
                                data.hasAppliances && (
                                    <div className={"properties-info__conveniences-card"}>
                                        <img width={24} height={24} src={kitchen} alt={"convenience"}/>
                                        <p>
                                            Бытовая техника
                                        </p>
                                    </div>
                                )
                            }
                            {
                                data.hasInternet && (
                                    <div className={"properties-info__conveniences-card"}>
                                        <img width={24} height={24} src={fastWifi} alt={"convenience"}/>
                                        <p>
                                            Интернет
                                        </p>
                                    </div>
                                )
                            }
                            {
                                data.hasSecurity && (
                                    <div className={"properties-info__conveniences-card"}>
                                        <img width={24} height={24} src={cameras} alt={"convenience"}/>
                                        <p>
                                            Охрана
                                        </p>
                                    </div>
                                )
                            }
                        </div>
                    </div>
                )
            }
        </div>
    );
};

export default PropertiesInfo;

