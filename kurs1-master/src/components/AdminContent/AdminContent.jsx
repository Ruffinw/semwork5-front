import React, {useContext, useEffect, useState} from 'react';
import "./adminContent.css"
import AdminUserList from "../AdminUserList/AdminUserList";
import {OtherContext} from "../../app/context/OtherContext";
import AdminUserEdit from "../AdminUserEdit/AdminUserEdit";
import AdminPropertiesList from "../AdminPropertiesList/AdminPropertiesList";
import AdminPropertyEdit from "../AdminPropertyEdit/AdminPropertyEdit";
import AdminRequests from "../AdminRequests/AdminRequests";

const AdminContent = () => {
    const [state, setState] = useState(0);

    const {adminEdit, setAdminEdit} = useContext(OtherContext)

    useEffect(() => {
        if(adminEdit.isActive) {
            if(adminEdit.typeOfEdit === "property" || adminEdit.typeOfEdit === "hotel") {
                setState(4)
            } else if(adminEdit.typeOfEdit === "user") {
                setState(3)
            }
        } else {
            setState(0)
        }
    }, [adminEdit.isActive]);

    useEffect(() => {
        if(state !== 3 && state !== 4) {
            setAdminEdit({
                isActive: false,
                typeOfEdit: "",
                id: -1,
            })
        }
    }, [state, ]);

    const handleChange = (num) => {
        setState(num);
    }

    const switchState = () => {
        switch (state) {
            case 0:
                return <AdminUserList />
            case 1:
                return <AdminPropertiesList />
            case 2:
                return <AdminRequests />
            case 3:
                return <AdminUserEdit />
            case 4:
                return <AdminPropertyEdit />
            default:
                return <AdminUserList/>
        }
    }

    return (
        <div className={'admin-content'}>
            <div className="admin-content__switch">
                <div onClick={e => handleChange(0)}
                     className={(state === 0 ? "admin-content__switch-item--active " : "") + "admin-content__switch-item"}>
                    Пользователи
                </div>
                <div onClick={e => handleChange(1)}
                     className={(state === 1 ? "admin-content__switch-item--active " : "") + "admin-content__switch-item"}>
                    Недвижимость
                </div>
                <div onClick={e => handleChange(2)}
                     className={(state === 2 ? "admin-content__switch-item--active " : "") + "admin-content__switch-item"}>
                    Заявки
                </div>
                {
                    (state === 3 || state === 4) && (
                        <div
                             className={"admin-content__switch-item--active admin-content__switch-item"}>
                            Редактирование
                        </div>
                    )
                }
            </div>
            {
                switchState()
            }
        </div>
    );
};

export default AdminContent;