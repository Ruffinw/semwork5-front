import React from 'react';
import "./feedBack.css"
import FeedBackCard from "../FeedBackCard/FeedBackCard";
import profile from "../../assets/profile.svg"
import {getAvatar} from "../../utils/images";
import {ref} from "yup";

const FeedBack = ({data, refetch}) => {

    return (
        <div className={"feedback"}>
            <div className={"default-padding"}>
                <div className={"feedback__inner"}>
                    <div className={"feedback__inner-title"}>
                        <h1 className={"feedback__inner-title-text"}>
                            Отзывы
                        </h1>
                    </div>
                    {
                        data.Feedback?.length > 0 && <div className={"feedback__inner-content"}>
                            {data.Feedback.map((elem, index) => <FeedBackCard
                                key={index}
                                data={elem}
                                refetch={refetch}
                            />)}
                        </div>
                    }
                    {
                        !(data.Feedback?.length > 0) &&<div className={"feedback__inner-content--no-coms"}>
                            Отзывов пока что нет, но вы можете стать первым!
                        </div>
                    }
                </div>
            </div>
        </div>
    );
};

export default FeedBack;