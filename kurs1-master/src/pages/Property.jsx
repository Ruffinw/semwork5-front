import React from 'react';
import PropertiesHeader from "../components/PropertiesHeader/PropertiesHeader";
import PropertiesBooking from "../components/PropertiesBooking/PropertiesBooking";
import PropertiesInfo from "../components/PropertiesInfo/PropertiesInfo";
import FeedBack from "../components/FeedBack/FeedBack";
import useFetch from "../hooks/useFetch";
import {useParams} from "react-router-dom";
import "./Property.css";

const Property = () => {
    let { id } = useParams();
    const {data, isLoading, refetch} = useFetch("/properties/list/" + id, {}, false, true)

    if(data && !isLoading) {
        return (
            <div className={"property-page"}>
                <div className={"property-page__inner"}>
                    <hr className={"line--gray"}/>
                    <PropertiesHeader data={data}/>
                    <div className={"properties-content default-padding"}>
                        <PropertiesInfo data={data} />
                        <PropertiesBooking data={data} />
                    </div>
                    <hr className={"hr-m--gray"} />
                    <FeedBack data={data} refetch={refetch} />
                </div>
            </div>
        );
    }
};

export default Property;

