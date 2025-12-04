import React, {useContext} from 'react';
import "./footer.css"
import insta from "../../assets/insta.svg"
import vk from  "../../assets/vk.svg"
import telegram from "../../assets/telegram.svg"
import {ModalsContext} from "../../app/context/ModalsContext";

const Footer = () => {
    const {setPrivacyShown} = useContext(ModalsContext)
    const {setTermsShown} = useContext(ModalsContext)

    return (
        <div className={"footer"}>
            <div className={"default-padding"}>
                <div className={"footer__inner"}>
                    <div className={"footer__elements"}>
                        <p className={"footer__element"}>
                            © 2024 Properties.by
                        </p>
                        <span className={"dot"}/>
                        <p onClick={e => setPrivacyShown(true)} className={"footer__element footer__btn"}>
                            Конфиденциальность
                        </p>
                        <span className={"dot"}/>
                        <p onClick={e => setTermsShown(true)} className={"footer__element footer__btn"} >
                            Условия
                        </p>
                    </div>
                    <div className={"footer_socialMedia"}>
                        <div className={"footer_socialMedia-item"}>
                            <img className={"socialMedia-ico"} src={insta} alt={"instagram"}/>
                        </div>
                        <div className={"footer_socialMedia-item"}>
                            <img className={"socialMedia-ico"} src={vk} alt={"vk"}/>
                        </div>
                        <div className={"footer_socialMedia-item"}>
                            <img className={"socialMedia-ico"} src={telegram} alt={"telegram"}/>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Footer;