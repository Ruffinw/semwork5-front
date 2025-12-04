import React, {useState} from 'react';
import arrowUp from "../../assets/arrowUp.svg";
import PropertiesGuestCard from "../PropertiesGuestCard/PropertiesGuestCard";
import  "./bookingGuests.css";

const BookingGuests = ({elder,
                           setElder, maxGuests, maxPets,
                           children,
                           setChildren,
                           babies, setBabies, pets, setPets, isPetsAllowed}) => {

    const [isOpen, setIsOpen] = useState(false);


    const handleOpen = (e) => {
        setIsOpen(!isOpen)
    }

    return (
        <div className={"hotels-choose__guests-wrapper"}>
            <div onClick={handleOpen} className={"hotels-choose__guests"}>
                <p>Для кого</p>
                <img className={"hotels-choose__guests-img" + (isOpen ? "--active" : "")} width={"16px"} height={"16px"}
                     src={arrowUp} alt={"arrowUp"}/>
            </div>
            {
                isOpen && (
                    <div className={"hotels-choose__guests-content"}>
                        <PropertiesGuestCard value={elder} setValue={setElder} title={"Взрослые"} desc={"От 13 лет"}/>
                        <PropertiesGuestCard value={children} setValue={setChildren} title={"Дети"} desc={"От 2 до 5 лет"}/>
                        <PropertiesGuestCard value={babies} setValue={setBabies} title={"Младенцы"} desc={"До 2 лет"}/>
                        {
                            isPetsAllowed && (
                                <PropertiesGuestCard value={pets} setValue={setPets} title={"Питомцы"} desc={"Домашние животные"}/>
                            )
                        }
                        <p className={"hotels-choose__guests-desc"}>
                            Жилье рассчитано максимум на {maxGuests} гостей.
                            {
                                isPetsAllowed && (
                                    "Если вы планируете привезти больше " + maxPets + " питомцев,\n" +
                                    "                            сообщите об этом хозяину."
                                )
                            }
                        </p>
                    </div>
                )
            }
        </div>
    );
};

export default BookingGuests;