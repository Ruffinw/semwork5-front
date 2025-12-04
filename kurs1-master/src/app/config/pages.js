import Main from "../../pages/Main";
import Property from "../../pages/Property";
import Profile from "../../pages/Profile";
import Personal from "../../pages/Personal";
import Security from "../../pages/Security";
import Transactions from "../../pages/Transactions";
import PropertiesManager from "../../pages/PropertiesManager";
import Admin from "../../pages/Admin";

export const pages = [
    {
        path: "/",
        element: <Main />,
    },
    {
        path: "/properties/:id",
        element: <Property />
    },
];

export const privatePages = [
    {
        path: "/profile",
        element: <Profile />,
    },
    {
        path: "/profile/personal",
        element: <Personal />
    },
    {
        path: "/profile/security",
        element: <Security />
    },
    {
        path: "/profile/transactions",
        element: <Transactions />
    },
];

export const forOwnerOnly = [
    {
        path: "/profile/manage",
        element: <PropertiesManager />,
    },
];

export const forAdminOnly = [
    {
        path: "/profile/admin",
        element: <Admin />,
    },
];