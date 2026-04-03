import React from "react";

import Form from "./Form";

import IMG from "../data/img.jpg";

function FormContainer() {
  return (
    <div className="form-container" id="contact-us">
      <Form />
      <div className="img-cont">
        
          <img src={IMG} alt="EPL" width="80%" />
      </div>
    </div>
  );
}

export default FormContainer;
