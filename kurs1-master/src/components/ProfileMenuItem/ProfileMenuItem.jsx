import React from 'react';
import "./profileMenuItem.css"

const ProfileMenuItem = ({icon, title, content, onClick}) => {
    return (
        <div onClick={onClick} className={"profileMenu-item"}>
            <div className={"profileMenu-item__icon-wrapper"}>
                <img className={"profileMenu-item__icon"} src={icon} alt={"icon"}/>
            </div>
            <div className={"profileMenu-item__content"}>
                <h5 className={"profileMenu-item__title"}>
                    {title}
                </h5>
                <p className={"profileMenu-item__text"}>
                    {content}
                </p>
            </div>
        </div>
    );
};

export default ProfileMenuItem;