import React, { useState } from "react";
import Button from "../../component/button";
import LabelledInput from "../../component/input";
import { toLocalStore } from "../../utils";

const inputs = [
  {
    name: "fName",
    id: "fName",
    label: "First Name",
    hidden: false,
  },
  {
    name: "lName",
    id: "lName",
    label: "Last Name",
    hidden: false,
  },
  {
    name: "email",
    id: "contact-email",
    label: "Email",
    hidden: false,
  },
  {
    name: "password",
    id: "password",
    label: "Password",
    hidden: false,
  },
  {
    name: "confirmPassword",
    id: "confirmPassword",
    label: "Confirm Password",
    hidden: false,
  },
];

const INITUSER = {
  fName: "",
  lName: "",
  email: "",
  password: "",
  confirmPassword: "",
  option1: false,
  option2: false,
};

function Register() {
  const [userInfo, setuserInfo] = useState(INITUSER);
  console.log(userInfo);

  const handleChange = (e) => {
    const { type, name, value, checked } = e.target;
    setuserInfo({ ...userInfo, [name]: type === "checkbox" ? checked : value });
  };

  const handleClick = () => {
    toLocalStore("users", userInfo);
    setuserInfo(INITUSER);
  };

  return (
    <>
      {inputs
        .filter((el) => el.hidden === false)
        .map((el, i, arr) => {
          return (
            <p key={el.id}>
              <LabelledInput
                inputValue={userInfo?.[el.name]}
                inputId={el.id}
                inputLabel={el.label}
                inputName={el.name}
                inputHandleChange={handleChange}
              />
            </p>
          );
        })}
      {/* <p>
        <LabelledInput
          inputId={"contact-name"}
          inputLabel={"Name"}
          inputName={"name"}
        />
      </p>
      <p>
        <LabelledInput
          inputId={"contact-email"}
          inputLabel={"Email"}
          inputName={"email"}
        />
      </p>
      <p>
        <LabelledInput
          inputId={"password"}
          inputLabel={"Password"}
          inputName={"password"}
        />
      </p>
       <p>
        <LabelledInput
          inputId={"confirmPassword"}
          inputLabel={"Confirm Password"}
          inputName={"confirmPassword"}
        />
      </p> */}

      <input
        type="checkbox"
        id="option1"
        name="option1"
        value="Option1"
        onChange={handleChange}
        checked={userInfo.option1}
      />
      <label htmlFor="option1">Option 1</label>
      <br />

      <input
        type="checkbox"
        id="option2"
        name="option2"
        value="Option2"
        onChange={handleChange}
        checked={userInfo.option2}
      />
      <label htmlFor="option2">Option 2</label>
      <br />

      <Button buttonText="Submit" onButtonClick={handleClick} />
    </>
  );
}

export default Register;
