import React from 'react';
import "./personalContent.css"
import NameForm from "../PersonalForms/NameForm";
import EmailForm from "../PersonalForms/EmailForm";
import PhoneForm from "../PersonalForms/PhoneForm";
import AddressForm from "../PersonalForms/AddressForm";
import DocumentsForm from "../PersonalForms/DocumentsForm";
import AvatarForm from "../PersonalForms/AvatarForm";
import shieldWithLock from "../../assets/lockWithShield.svg"
import lock from "../../assets/lock.svg"
import eye from "../../assets/eye.svg"

const PersonalContent = () => {

    return (
        <div className={"personal-content"}>
            <div className={"personal-content__forms"}>
                <NameForm />
                <EmailForm />
                <PhoneForm />
                <AddressForm />
                <DocumentsForm />
                <AvatarForm />
            </div>
            <div className={"personal-content__info"}>
                <div className={"personal-content__info-block"}>
                    <div className={"personal-content__info-item"}>
                        <img className={"personal-content__ico-item"} src={shieldWithLock} alt={"shield with lock"}/>
                        <h1 className={"personal-content__info-title"}>Почему здесь нет моих данных?</h1>
                        <p className={"personal-content__info-desc"}>Мы скрываем определенную информацию аккаунта, чтобы
                            защитить вашу личность.</p>
                    </div>
                    <div className={"personal-content__info-item"}>
                        <img className={"personal-content__ico-item"} src={lock} alt={"lock"}/>
                        <h1 className={"personal-content__info-title"}>Какие сведения можно редактировать?</h1>
                        <p className={"personal-content__info-desc"}>Контактную информацию и персональные данные можно редактировать. Если вы подтвердили личность с помощью этих данных, в следующий раз при бронировании или приеме гостей нужно будет снова это сделать.</p>
                    </div>
                    <div className={"personal-content__info-item"}>
                        <img className={"personal-content__ico-item"} src={eye} alt={"eye"}/>
                        <h1 className={"personal-content__info-title"}>Какая информация доступна другим?</h1>
                        <p className={"personal-content__info-desc"}>Мы сообщаем гостям и хозяевам контактную информацию друг друга только после подтверждения бронирования.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PersonalContent;