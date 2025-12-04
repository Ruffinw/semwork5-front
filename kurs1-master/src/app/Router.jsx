import React, {useContext} from 'react';
import {forAdminOnly, forOwnerOnly, pages, privatePages} from "./config/pages";
import {Route, Routes} from "react-router-dom";
import {UserContext} from "./context/UserContext";
import {decodeToken} from "../utils/tokens";
import NotFound from "../pages/Errors/NotFound";

const Router = () => {
    const {isAuth} = useContext(UserContext);
    return (
        <Routes>
            <Route path={"*"} element={<NotFound />}></Route>
            {
                isAuth &&
                (decodeToken().role === "Admin")
                && forAdminOnly.map((elem, index) => (
                        <Route key={index}  {...elem}></Route>
                    )
                )
            }
            {
                isAuth &&
                (decodeToken().role === "Admin" || decodeToken().role === "Owner")
                && forOwnerOnly.map((elem, index) => (
                        <Route key={index}  {...elem}></Route>
                    )
                )
            }
            {
                isAuth && privatePages.map((elem, index) => (
                    <Route key={index}  {...elem}></Route>
                    )
                )
            }
            {
                pages.map((elem, index) => (
                        <Route key={index} {...elem}></Route>
                    ))
            }
        </Routes>
);
};

export default Router;