import React, {useState} from 'react';
import Input from "../../ui/Input/Input";
import Button from "../../ui/Button/Button";
import {createCompany} from "../../../api/API";
import useInfoPopup from "../../../hooks/useInfoPopup";

const PropertyAddRegister = ({setState}) => {
    const [formData, setFormData] = useState({
        fullName: '',
        shortName: '',
        inn: '',
        address: '',
    })
    const [error, setError] = useState("")
    const {showInfoPopup} = useInfoPopup()

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        const payload = await createCompany(formData)
        if(payload.data?.error) {
            setError(payload.data?.error)
        } else if(payload.status === 200) {
            showInfoPopup("Компания успешно зарегистрирована")
            setState(2)
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <div className={"property-add__register"}>
                <h1 className={"property-add__register-title"}>
                    Регистрация компании
                </h1>
                <Input name={"fullName"}
                       placeholder={"Введите полное название компании"}
                       title={"Полное название"}
                       value={formData.fullName}
                       onChange={handleChange}/>
                <Input name={"shortName"}
                       placeholder={"Введите краткое название"}
                       title={"Краткое название"}
                       value={formData.shortName}
                       onChange={handleChange}/>
                <Input name={"inn"}
                       placeholder={"Введите ИНН"}
                       title={"ИНН"}
                       value={formData.inn}
                       onChange={handleChange}/>
                <Input name={"address"}
                       placeholder={"Введите адрес"}
                       title={"Адрес"}
                       value={formData.address}
                       onChange={handleChange}/>
                {error && <p className={"ui-error"}>{error}</p>}
                <Button type={"submit"}>
                    Зарегистрировать
                </Button>
            </div>
        </form>
    );
};

export default PropertyAddRegister;

