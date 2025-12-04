import './App.css';
import {BrowserRouter} from "react-router-dom";
import Header from "../components/Header/Header";
import Router from "./Router";
import Footer from "../components/Footer/Footer";
import {ModalsWrapper} from "./context/ModalsContext";
import {UserWrapper} from "./context/UserContext";
import {PopupWrapper} from "./context/PopupContext";
import Modals from "../pages/Modals";
import {OtherWrapper} from "./context/OtherContext";

function App() {

    return (
            <UserWrapper>
                <PopupWrapper>
                    <ModalsWrapper>
                        <OtherWrapper>
                            <BrowserRouter>
                                <div className="App">

                                    <Header />
                                    <Router />
                                    <Footer />
                                    <Modals/>
                                </div>
                            </BrowserRouter>
                        </OtherWrapper>
                    </ModalsWrapper>
                </PopupWrapper>
            </UserWrapper>
);
}

export default App;
