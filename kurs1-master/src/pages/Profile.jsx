import React from 'react';
import ProfileHeader from "../components/ProfileHeader/ProfileHeader";
import ProfileMenu from "../components/ProfileMenu/ProfileMenu";

const Profile = () => {
    return (
        <div className={"profile-page"}>
            <div className={"default-padding"}>
                <div className={"profile-page__inner"}>
                    <ProfileHeader/>
                    <ProfileMenu/>
                </div>
            </div>
        </div>
    );
};

export default Profile;