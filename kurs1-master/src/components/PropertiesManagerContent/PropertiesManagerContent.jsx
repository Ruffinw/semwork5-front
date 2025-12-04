import React, {useContext, useEffect, useState} from 'react';
import "./propertiesManagerContent.css"
import TransactionsActive from "../TransactionsActive/TransactionsActive";
import PropertiesManagerAdd from "../PropertiesManagerAdd/PropertiesManagerAdd";
import PropertiesManagerList from "../PropertiesManagerList/PropertiesManagerList";
import PropertiesManagerBooked from "../PropertiesManagerBooked/PropertiesManagerBooked";
import {OtherContext} from "../../app/context/OtherContext";
import PropertiesManageEdit from "../PropertiesManageEdit/PropertiesManageEdit";

const PropertiesManagerContent = () => {
    const [state, setState] = useState(1); // По умолчанию показываем список


    const handleChange = (num) => {
        setState(num);
        // Если переключаемся вручную, закрываем редактирование
        if (num !== 3) {
            setPropertyEdit({
                isActive: false,
                info: {},
            });
        }
    }

    const {propertyEdit, setPropertyEdit} = useContext(OtherContext)

    useEffect(() => {
        // Открываем редактирование только если есть активное редактирование и ID объекта
        if(propertyEdit.isActive && propertyEdit.info && propertyEdit.info.id) {
            setState(3)
        } else if(state === 3 && !propertyEdit.isActive) {
            // Если редактирование закрыто, возвращаемся к списку
            setState(1)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [propertyEdit.isActive, propertyEdit.info?.id]);

    const switchState = () => {
        switch (state) {
            case 0:
                return <PropertiesManagerAdd />
            case 1:
                return <PropertiesManagerList />
            case 2:
                return <PropertiesManagerBooked />
            case 3:
                return <PropertiesManageEdit />
            default:
                return <TransactionsActive/>
        }
    }

    return (
        <div className={'properties-manager-content'}>
            <div className="properties-manager-content__switch">
                <div onClick={e => handleChange(0)}
                     className={`${state === 0 ? "properties-manager-content__switch-item--active " : ""}properties-manager-content__switch-item`}>
                    Добавить недвижимость
                </div>
                <div onClick={e => handleChange(1)}
                     className={`${state === 1 ? "properties-manager-content__switch-item--active " : ""}properties-manager-content__switch-item`}>
                    Список недвижимости
                </div>
                <div onClick={e => handleChange(2)}
                     className={`${state === 2 ? "properties-manager-content__switch-item--active " : ""}properties-manager-content__switch-item`}>
                    Заявки
                </div>
                {
                    state === 3 && <div
                         className="properties-manager-content__switch-item--active properties-manager-content__switch-item">
                        Редактирование
                    </div>
                }
            </div>
            {
                switchState()
            }
        </div>
    );
};

export default PropertiesManagerContent;

