import React from "react";
import { useAuth } from "../context/AuthContext";
import "../styles/Auth.css";

const Profile = () => {
  const { user } = useAuth();

  return (
    <div className="profile-card">
      <h2>Your Profile</h2>
      <p><b>Email:</b> {user?.email}</p>
      <p><b>User ID:</b> {user?.uid}</p>
    </div>
  );
};

export default Profile;
