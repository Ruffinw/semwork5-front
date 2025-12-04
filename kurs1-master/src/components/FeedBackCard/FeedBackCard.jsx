import React from 'react';
import template from "../../assets/template.jpg"
import "./feedBackCard.css"
import {getTimeDeltaFromNow} from "../../utils/time";
import {getAvatar} from "../../utils/images";
import profile from "../../assets/profile.svg";
import cross from "../../assets/close.svg"
import tick from "../../assets/tick.svg"
import {decodeToken} from "../../utils/tokens";
import {feedbackAdminAccept, feedbackAdminReject, feedbackReject} from "../../api/API";
import useInfoPopup from "../../hooks/useInfoPopup";

const FeedBackCard = ({data, refetch}) => {

    const {showInfoPopup} = useInfoPopup();

    const handleAdminReject = () => {
        feedbackAdminReject({id: data.id}).then(
            e => {
                refetch()
                showInfoPopup("Отзыв удален")
            })
    }

    const handleAdminAccept = () => {
        feedbackAdminAccept({id: data.id}).then(
            e => {
                refetch()
                showInfoPopup("Отзыв принят")
            })
    }

    const handleReject = () => {
        feedbackReject({id: data.id}).then(
            e => {
                refetch()
                showInfoPopup("Отзыв удален")
            })
    }

     return (
        <div className={"fb-card"}>
            <div className={"fb-card__header"}>
                <img className={"fb-card__avatar"} width={48} height={48} src={data.user.personalInfo.avatar !== "" ? getAvatar(data.user.personalInfo.avatar) : profile}/>
                <div className={"fb-card__header-info"}>
                    <h2 className={"fb-card__info"}>
                        {data.user.personalInfo.firstName + " " +
                            data.user.personalInfo.lastName}
                    </h2>
                    <div className={"fb-card__estimation"}>
                        <div className={"fb-card__date"}>
                            {
                                getTimeDeltaFromNow(new Date(data.createdAt.split("T")[0])) + " " + "дней назад"
                            }
                        </div>
                        {
                            decodeToken()?.role === "Admin" &&
                            (<div className={"fb-card__admin-actions"}>
                                <img src={cross} onClick={handleAdminReject} className={"fb-card__btn"} width={15} height={15}/>
                                {
                                    data.status === "Waiting" &&
                                    <img src={tick} onClick={handleAdminAccept} className={"fb-card__btn"} width={15}
                                         height={15}/>
                                }
                            </div>)
                        }
                        {
                        (decodeToken()?.sub === data.user.id && decodeToken()?.role !== "Admin") &&
                            (<div className={"fb-card__admin-actions"}>
                                <img src={cross} onClick={handleReject} className={"fb-card__btn"} width={15} height={15}/>
                            </div>)
                        }
                    </div>
                </div>
                {
                    data.status === "Waiting" && (
                        <p className={"ui-error"}>hidden</p>
                    )
                }
            </div>
            <div className={"fb-card__content"}>
                <p className={"fb-card__content-text"}>
                    {data.message}
                </p>
            </div>
        </div>
    );
};

export default FeedBackCard;