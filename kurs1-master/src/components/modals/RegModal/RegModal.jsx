import React, {useContext, useEffect, useState} from 'react';
import "../auth.css"
import {ModalsContext} from "../../../app/context/ModalsContext";
import Modal from "../Modal";
import {UserContext} from "../../../app/context/UserContext";
import {setTokens} from "../../../utils/tokens";
import * as Yup from "yup";
import {useFormik} from "formik";
import {getSelfInfo, login, register} from "../../../api/API";
import useInfoPopup from "../../../hooks/useInfoPopup";

const RegModal = () => {
    const {isRegShown, setRegShown, setLoginShown} = useContext(ModalsContext);

    const {setAuth, setSelfInfo} = useContext(UserContext);
    const [{data}, setData] = useState({});
    const [error, setError] = useState("")



    const validateSchema = Yup.object().shape({
        login: Yup.string().required("Введите логин"),
        email: Yup.string().email("Почта указана не верно"),
        password: Yup.string().required("Введите пароль"),
    });

    const formik = useFormik({
        initialValues: {
            login: '',
            email: '',
            password: '',
            confirmPassword: '',
        },
        validationSchema: validateSchema,
        validateOnChange: false,
        validateOnMount: false,
        validateOnBlur: false,
        onSubmit: async (values, { resetForm }) => {
            if(values.password === values.confirmPassword) {
                const data = await register({
                    login: values.login,
                    email: values.email,
                    password: values.password,
                })
                setData(data)
            } else {
                setError("Пароли не одинаковые")
            }
        },
    });

    const {showInfoPopup} = useInfoPopup()

    useEffect(() => {
        if(formik.errors) {
            for(let key in formik.errors) {
                setError(formik.errors[key].toString())
                break;
            }
        }
    }, [formik.errors, ]);

    useEffect(() => {
        setError("")
        if(data?.error) {
            setError(data.error)
        } else if(data?.accessToken) {
            setTokens(data.accessToken, data.refreshToken)
            setRegShown(false);
            setAuth(true);
            getSelfInfo().then((data) => {
                setSelfInfo(data.data)
            });
            formik.resetForm()
            showInfoPopup("Вы вошли в аккаунт")
        }
    }, [data, ]);

    const handleSwitch = () => {
        setRegShown(false);
        setLoginShown(true);
    }

    if(isRegShown) {
        return (
            <Modal setOpen={setRegShown} title={"Войдите или зарегистрируйтесь"}>
                <form onSubmit={formik.handleSubmit}>
                    <div className={"auth"}>
                        <h1 className={"auth__title"}>Добро пожаловать Properties.by</h1>
                        {
                            error && <div className={"auth__errors"}>
                                <p onClick={handleSwitch} className={"auth__error"}>
                                    {error}
                                </p>
                            </div>
                        }
                        <div>
                            <div className={"auth__forms"}>
                                <div className={"auth__form"}>
                                    <input placeholder={"Логин"}
                                           value={formik.values.login}
                                           name={'login'}
                                           onChange={formik.handleChange}
                                           className={"auth__form-input"}/>
                                </div>
                                <div className={"auth__form"}>
                                    <input placeholder={"Почта"}
                                           value={formik.values.email}
                                           name={'email'}
                                           onChange={formik.handleChange}
                                           className={"auth__form-input"}/>
                                </div>
                                <div className={"auth__form"}>
                                    <input type={"password"}
                                           value={formik.values.password}
                                           name={'password'}
                                           onChange={formik.handleChange}
                                           placeholder={"Пароль"}
                                           className={"auth__form-input"}/>
                                </div>
                                <div className={"auth__form"}>
                                    <input type={"password"}
                                           name={"confirmPassword"}
                                           value={formik.values.confirmPassword}
                                           onChange={formik.handleChange}
                                           placeholder={"Повтор пароля"}
                                           className={"auth__form-input"}/>
                                </div>
                            </div>
                            <div className={"auth__info"}>
                                <p onClick={handleSwitch} className={"auth__have-account"}>
                                    У вас уже есть аккаунт?
                                </p>
                            </div>
                        </div>
                        <button type={"submit"} className={"auth__button"}>
                            Зарегистрироваться
                        </button>
                    </div>
                </form>
            </Modal>
        );
    }
};

export default RegModal;