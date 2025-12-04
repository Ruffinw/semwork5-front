import React, {useContext, useState} from 'react';
import PersonalForm from "../PersonalForm/PersonalForm";
import {UserContext} from "../../app/context/UserContext";
import * as Yup from "yup";
import {useFormik} from "formik";
import {editEmail, editSelfInfo} from "../../api/API";

const AddressForm = () => {

    const {selfInfo, setSelfInfo} = useContext(UserContext);

    const [isOpen, setOpen] = useState(false);

    const validateSchema = Yup.object().shape({
        country: Yup.string().required("Это поле обязательно"),
        address: Yup.string().required("Это поле обязательно"),
        town: Yup.string().required("Это поле обязательно"),
        postalCode: Yup.string().required("Это поле обязательно"),
    });

    const formik = useFormik({
        initialValues: {
            country: selfInfo.personalInfo?.country,
            town: selfInfo.personalInfo?.town,
            address: selfInfo.personalInfo?.address,
            postalCode: selfInfo.personalInfo?.postalCode,
        },
        validationSchema: validateSchema,
        validateOnChange: false,
        validateOnMount: false,
        validateOnBlur: false,
        onSubmit: async (values, { resetForm }) => {
            const {data} = await editSelfInfo(values);
            if(data) {
                setSelfInfo(data)
                setOpen(false)
            }
        },
    });

    return (
        <PersonalForm title={"Адрес"}
                      value={selfInfo.personalInfo?.country
                          ?
                          selfInfo.personalInfo?.country + ", " + selfInfo.personalInfo?.town + ", " +
                          selfInfo.personalInfo?.address + ", " + selfInfo.personalInfo?.postalCode
                          :
                          "Нет данных"
                            }
                      isOpen={isOpen}
                      setOpen={setOpen}
                      description={"Используйте постоянный почтовый адрес."}
        >
            <form onSubmit={formik.handleSubmit}>
                <div className={"address-forms"}>
                    <div className={"personal-form-input"}>
                        <div className={"personal-form-input__label"}>
                            Страна
                        </div>
                        <input className={"personal-form-input__input"}
                               name={"country"}
                               value={formik.values.country}
                               onChange={formik.handleChange}
                               placeholder={"Введите страну"}/>
                    </div>
                    <div className={"personal-form-input"}>
                        <div className={"personal-form-input__label"}>
                            Адрес
                        </div>
                        <input className={"personal-form-input__input"}
                               value={formik.values.address}
                               name={"address"}
                               onChange={formik.handleChange}
                               placeholder={"Введите адрес"}/>
                    </div>
                    <div className={"personal-form-input"}>
                        <div className={"personal-form-input__label"}>
                            Город
                        </div>
                        <input className={"personal-form-input__input"}
                               value={formik.values.town}
                               name={"town"}
                               onChange={formik.handleChange}
                               placeholder={"Введите город"}/>
                    </div>
                    <div className={"personal-form-input"}>
                        <div className={"personal-form-input__label"}>
                            Индекс
                        </div>
                        <input className={"personal-form-input__input"}
                               value={formik.values.postalCode}
                               name={"postalCode"}
                               onChange={formik.handleChange}
                               placeholder={"Введите почтовый индекс"}/>
                    </div>
                </div>
                <button type={"submit"} className={"personal-form-button"}>
                    Cохранить
                </button>
            </form>
        </PersonalForm>
    );
};

export default AddressForm;