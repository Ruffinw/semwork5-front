import React from 'react';
import ProfileMenuItem from "../ProfileMenuItem/ProfileMenuItem";
import "./profileMenu.css"
import admin from "../../assets/admin.svg"
import hotel from "../../assets/hotel.svg"
import shield from "../../assets/shield.svg";
import personal from "../../assets/personal.svg"
import paper from "../../assets/paper.svg"
import {useNavigate} from "react-router-dom";
import {decodeToken} from "../../utils/tokens";


const ProfileMenu = () => {
    const navigate = useNavigate();

    return (
        <div className={"profile-menu"}>
            <ProfileMenuItem onClick={e => navigate("/profile/personal")} icon={personal} title={"Личная информация"} content={"Предоставьте личные и контактные данные"} />
            <ProfileMenuItem onClick={e => navigate("/profile/security")} icon={shield} title={"Вход и безопасность"} content={"Обновите пароль и обеспечьте безопасность аккаунта"} />
            <ProfileMenuItem onClick={e => navigate("/profile/transactions")} icon={paper} title={"Мои заявки"} content={"Просмотрите историю заявок на аренду и покупку"} />
            {
                (decodeToken().role === "Owner" || decodeToken().role === "Admin") &&
                <ProfileMenuItem icon={hotel} onClick={e => navigate("/profile/manage")} title={"Управление недвижимостью"} content={"Управляйте своей недвижимостью, расчитывайте прибыль и смотрите историю заявок"} />
            }
            {
                decodeToken().role === "Admin" && <ProfileMenuItem onClick={e => navigate("/profile/admin")} icon={admin} title={"Админ панель"} content={"Управление веб сайтом и БД"} />
            }
        </div>
    );
};

export default ProfileMenu;