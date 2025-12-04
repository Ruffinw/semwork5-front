import React from 'react';
import LoginModal from "../components/modals/LoginModal/LoginModal";
import RegModal from "../components/modals/RegModal/RegModal";
import PropertiesBookModal from "../components/modals/PropertiesBookModal/PropertiesBookModal";
import PropertyAddModal from "../components/modals/PropertyAddModal/PropertyAddModal";
import PropertyBookingModal from "../components/modals/PropertyBookingModal/PropertyBookingModal";
import PropertiesManageModal from "../components/modals/PropertiesManageModal/PropertiesManageModal";
import InfoPopup from "../components/InfoPopup/InfoPopup";
import PropertiesManageBookedModal from "../components/modals/PropertiesManageBookedModal/PropertiesManageBookedModal";
import FeedbackModal from "../components/modals/FeedbackModal/FeedbackModal";
import UserListModal from "../components/modals/UserListModal/UserListModal";
import PropertiesListModal from "../components/modals/PropertiesListModal/PropertiesListModal";
import Privacy from "../components/modals/Privacy/Privacy";
import Terms from "../components/modals/Terms/Terms";

const Modals = () => {
    return (
        <>
            <LoginModal />
            <RegModal />
            <PropertiesBookModal />
            <PropertyAddModal />
            <PropertyBookingModal />
            <PropertiesManageModal />
            <InfoPopup />
            <PropertiesManageBookedModal />
            <FeedbackModal />
            <UserListModal />
            <PropertiesListModal />
            <Privacy/>
            <Terms />
        </>
    );
};

export default Modals;