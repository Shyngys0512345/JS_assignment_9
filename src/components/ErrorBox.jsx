import React from "react";

const ErrorBox = ({ message }) => (
  <div style={{ color: "red", textAlign: "center", margin: "20px" }}>
    {message}
  </div>
);

export default ErrorBox;
