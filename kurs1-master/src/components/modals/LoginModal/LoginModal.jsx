import React, {useContext, useEffect, useState} from 'react';
import Modal from "../Modal";
import "../auth.css"
import {ModalsContext} from "../../../app/context/ModalsContext";
import * as Yup from "yup";
import {useFormik} from "formik";
import {getSelfInfo, login} from "../../../api/API";
import {setTokens} from "../../../utils/tokens";
import {UserContext} from "../../../app/context/UserContext";
import useInfoPopup from "../../../hooks/useInfoPopup";

const LoginModal = () => {
    const {isLoginShown, setLoginShown, setRegShown     } = useContext(ModalsContext);
    const {setAuth, setSelfInfo} = useContext(UserContext);
    const [data, setData] = useState({});
    const [error, setError] = useState("")
    const {showInfoPopup} = useInfoPopup()

    const validateSchema = Yup.object().shape({
        login: Yup.string().required("Введите логин"),
        password: Yup.string().required("Введите пароль"),
    });

    const formik = useFormik({
        initialValues: {
            login: '',
            password: ''
        },
        validationSchema: validateSchema,
        validateOnChange: false,
        validateOnMount: false,
        validateOnBlur: false,
        onSubmit: async (values, { resetForm }) => {
            const data = await login({
                login: values.login,
                password: values.password,
            })
            setData(data)
        },
    });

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
        if(data?.data?.error) {
            setError(data.data.error)
        } else if(data?.data?.accessToken) {
            setTokens(data.data.accessToken, data.data.refreshToken)
            setLoginShown(false);
            setAuth(true);
            getSelfInfo().then((data) => {
                setSelfInfo(data.data)
            });
            formik.resetForm()
            showInfoPopup("Вы вошли в аккаунт")
        }
    }, [data?.data, ]);

    const handleSwitch = () => {
        setLoginShown(false);
        setRegShown(true);
    }

    if(isLoginShown) {
        return (
            <Modal setOpen={setLoginShown} title={"Войдите или зарегистрируйтесь"}>
                <form onSubmit={formik.handleSubmit}>
                    <div className={"auth"}>
                        <h1 className={"auth__title"}>Авторизуйтесь в системе</h1>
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
                                    <input
                                        value={formik.values.login}
                                        onChange={formik.handleChange}
                                        name={"login"}
                                        placeholder={"Логин"}
                                        className={"auth__form-input"}/>
                                </div>
                                <div className={"auth__form"}>
                                    <input type={"password"}
                                           value={formik.values.password}
                                           onChange={formik.handleChange}
                                           name={"password"}
                                           placeholder={"Пароль"}
                                           className={"auth__form-input"}/>
                                </div>
                            </div>
                            <div className={"auth__info"}>
                                <p onClick={handleSwitch} className={"auth__have-account"}>
                                    У вас еще нет аккаунта?
                                </p>
                            </div>
                        </div>
                        <button type={'submit'} className={"auth__button"}>
                            Войти
                        </button>
                    </div>
                </form>
            </Modal>
        );
    }
};

export default LoginModal;