import React, {useContext, useState} from 'react';
import PersonalForm from "../PersonalForm/PersonalForm";
import "./securityPasswordForm.css"
import {UserContext} from "../../app/context/UserContext";
import * as Yup from "yup";
import {useFormik} from "formik";
import {changePassword, editEmail} from "../../api/API";

const SecurityPasswordForm = () => {
    const [isOpen, setOpen] = useState(false);
    const [error, setError] = useState("");


    const validateSchema = Yup.object().shape({
        oldPassword: Yup.string().required("Это поле обязательно"),
        password: Yup.string().required("Это поле обязательно"),
    });

    const formik = useFormik({
        initialValues: {
            oldPassword: '',
            password: '',
            confirmPassword: '',
        },
        validationSchema: validateSchema,
        validateOnChange: false,
        validateOnMount: false,
        validateOnBlur: false,
        onSubmit: async (values, { resetForm }) => {
            if(values.password === values.confirmPassword) {
                const {data} = await changePassword({
                    oldPassword: values.oldPassword,
                    password: values.password,
                });
                if(data.error) {
                    setError(data.error)
                } else {
                    setError("")
                    setOpen(false);
                    resetForm();
                }
            } else {
                setError("Пароли не совпадают")
            }
        },
    });

    return (
        <PersonalForm title={"Пароль"}
                      value={"Изменить пароль для входа в аккаунт"}
                      description={"Помните! Установка одинаковых паролей на разных сайтах может быть опасно для вашей учетной записи!"}
                      setOpen={setOpen}
                      isOpen={isOpen}>
            <form onSubmit={formik.handleSubmit}>
                <div className={"password-form"}>
                    <div className={"password-form__input-wrapper"}>
                        <p className={"password-form__input-text"}>
                            Текущий пароль
                        </p>
                        <div className={"password-form__input"}>
                            <input
                                name={"oldPassword"}
                                value={formik.values.oldPassword}
                                onChange={formik.handleChange}
                                type={"password"}/>
                        </div>
                    </div>
                    <div className={"password-form__input-wrapper"}>
                        <p className={"password-form__input-text"}>
                            Новый пароль
                        </p>
                        <div className={"password-form__input"}>
                            <input type={"password"}
                                   name={"password"}
                                   value={formik.values.password}
                                   onChange={formik.handleChange}/>
                        </div>
                    </div>
                    <div className={"password-form__input-wrapper"}>
                        <p className={"password-form__input-text"}>
                            Подтвердите пароль
                        </p>
                        <div className={"password-form__input"}>
                            <input type={"password"}
                                   name={"confirmPassword"}
                                   value={formik.values.confirmPassword}
                                   onChange={formik.handleChange}/>
                        </div>
                        {
                            error && (
                                <p className={"password-form__error"}>
                                    {error}
                                </p>
                            )
                        }
                    </div>
                    <button type={"submit"} className={"password-form__button"}>
                    Обновить пароль
                    </button>
                </div>
            </form>
        </PersonalForm>
    );
};

export default SecurityPasswordForm;