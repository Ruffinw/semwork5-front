import React, {useContext, useState} from 'react';
import logo from "../../assets/logo.png"
import "./header.css"
import btn from "../../assets/btn.svg"
import red from "../../assets/template.jpg"
import {ModalsContext} from "../../app/context/ModalsContext";
import {UserContext} from "../../app/context/UserContext";
import {useNavigate} from "react-router-dom";
import {getAvatar} from "../../utils/images";
import {logout} from "../../api/API";
import {decodeToken, setTokens} from "../../utils/tokens";
import avatar from "../../assets/profile.svg"
import useInfoPopup from "../../hooks/useInfoPopup";

const Header = () => {
    const [isMenuOpened, setMenuOpened] = useState(false);
    const {setLoginShown, setRegShown, setPropertyAddShown} = useContext(ModalsContext)
    const {selfInfo} = useContext(UserContext)
    const {isAuth, setAuth} = useContext(UserContext)
    const navigate = useNavigate()
    const {showInfoPopup} = useInfoPopup();

    const handleMenuOpen = () => {
        setMenuOpened(!isMenuOpened)
    }

    const handleRegiterShow = () => {
        setMenuOpened(false);
        setRegShown(true)
    }



    const handleLoginShow = () => {
        setMenuOpened(false)
        setLoginShown(true)
    }

    const handlePropertyAddShow = () => {
        if(isAuth) {
            setMenuOpened(false)
            setPropertyAddShown(true)
        } else {
            handleLoginShow();
            showInfoPopup("Войдите в аккаунт")
        }

    }

    const handleLogout = async () => {
        await logout().then(e => {
            setTokens("", "");
            setAuth(false);
            setMenuOpened(false);
            navigate("/");
        });
    }

    const handleProfile = () => {
        navigate("/profile")
        setMenuOpened(false)
    }

    return (
        <header className={"header"}>
            <div className={"wrapper"}>
                <div className={"header__inner default-padding"}>
                    <div className={"logo"} onClick={e => navigate("/")}>
                        <h1 className={"logo__text"}>Properties.by</h1>
                    </div>
                    <div className={"nav"}>
                        {
                            (decodeToken()?.role !== "Owner" || !isAuth) && <div onClick={handlePropertyAddShow} className={"lease"}>
                            <span className={"lease__btn"}>
                                Разместить недвижимость на Properties.by
                            </span>
                            </div>
                        }
                        {
                            isAuth && decodeToken()?.role === "Owner" && <div className={"lease"}>
                            <span className={"lease__btn"}>
                                Вы - владелец недвижимости
                            </span>
                            </div>
                        }
                        <div className={"profile-wrapper"}>
                            <div onClick={handleMenuOpen} className={"profile"}>
                                <img className={"profile__deco"} src={btn} alt={"btn"}/>
                                <img className={"profile__img"} src={selfInfo.personalInfo?.avatar ?
                                    getAvatar(selfInfo.personalInfo?.avatar) : avatar
                                } alt={"avatar"}/>
                            </div>
                            {
                                isMenuOpened && (
                                    <div className={"header-menu"}>
                                        {
                                            !isAuth && (
                                                <>
                                                    <div onClick={handleRegiterShow} className={"header-menu__item"}>
                                                        Зарегистрироваться
                                                    </div>
                                                    <div onClick={handleLoginShow} className={"header-menu__item"}>
                                                        Войти
                                                    </div>
                                                </>
                                            )
                                        }
                                        {
                                            isAuth && (
                                                <>
                                                    <div onClick={handleProfile} className={"header-menu__item"}>
                                                        Профиль
                                                    </div>
                                                    <hr className={"line--gray"}/>
                                                    <div onClick={handleLogout} className={"header-menu__item"}>
                                                        Выйти
                                                    </div>
                                                </>
                                            )
                                        }
                                    </div>
                                )
                            }
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;