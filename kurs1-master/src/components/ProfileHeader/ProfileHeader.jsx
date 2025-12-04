import React, {useContext} from 'react';
import "./profileHeader.css"
import {UserContext} from "../../app/context/UserContext";

const ProfileHeader = () => {
    const {selfInfo} = useContext(UserContext);
    return (
        <div className={"profile-header"}>
            <h1 className={"profile-header__title"}>
                Аккаунт
            </h1>
            <p className={"profile-header__email"}>
                {selfInfo.email}
            </p>
        </div>
    );
};

export default ProfileHeader;