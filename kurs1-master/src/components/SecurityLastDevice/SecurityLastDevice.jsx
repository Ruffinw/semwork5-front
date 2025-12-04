import React from 'react';
import "./securityLastDevice.css"
import computer from "../../assets/computer.svg"
import {remoteLogout} from "../../api/API";

const SecurityLastDevice = ({id, refetch, createdAt}) => {

    const removeDevice = () => {
        remoteLogout({id}).then(e => {
            refetch();
        })
    }

    return (
        <div className={"last-device"}>
            <div className={"last-device__wrapper"}>
                <img className={"last-device__ico"} src={computer} alt={"computer"}/>
                <div className={"last-device__info"}>
                    <p className={"last-device__title"}>Сеанс</p>
                    <p className={"last-device__date"}>{createdAt.split("T")[0]}</p>
                </div>
            </div>
            <div onClick={removeDevice} className={"last-device__btn"}>
                Выйти на устройстве
            </div>
        </div>
    );
};

export default SecurityLastDevice;