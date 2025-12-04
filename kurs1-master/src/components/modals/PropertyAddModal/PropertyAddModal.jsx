import React, {useContext, useState} from 'react';
import "./propertyAddModal.css"
import Modal from "../Modal";
import {ModalsContext} from "../../../app/context/ModalsContext";
import PropertyAddStartScreen from "../PropertyAddModal/PropertyAddStartScreen";
import PropertyAddRegister from "../PropertyAddModal/PropertyAddRegister";
import PropertyAddEndScreen from "../PropertyAddModal/PropertyAddEndScreen";
import useFetch from "../../../hooks/useFetch";

const PropertyAddModal = () => {
    const {isPropertyAddShown, setPropertyAddShown} = useContext(ModalsContext);

    const [state, setState] = useState(0);

    const {data} = useFetch("/company/check", {}, false, true)
    const switchShow = () => {
        switch (state) {
            case 0:
                return <PropertyAddStartScreen setState={setState} />
            case 1:
                if(data.canCreate) return <PropertyAddRegister setState={setState}  />
                else setState(2);
                break;
            case 2:
                return <PropertyAddEndScreen setState={setState} setPropertyAddShown={setPropertyAddShown} />
            default:
                return <PropertyAddStartScreen setState={setState} />
        }
    }

    if(isPropertyAddShown) return (
        <Modal setOpen={setPropertyAddShown} title={"Добавление недвижимости"}>
            {switchShow()}
        </Modal>
    );
};

export default PropertyAddModal;

