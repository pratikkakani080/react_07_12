import React from "react";
import Button from "../../component/button";
import LabelledInput from "../../component/input";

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

function Register() {
  return (
    <>
      {inputs
        .filter((el) => el.hidden === false)
        .map((el, i, arr) => {
          return (
            <p key={el.id}>
              <LabelledInput
                inputId={el.id}
                inputLabel={el.label}
                inputName={el.name}
                inputHandleChange={(e) => {
                  const { name, value } = e.target;
                  console.log(name, value);
                }}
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
        onChange={(e) => console.log(e.target.name, e.target.checked)}
      />
      <label htmlFor="option1">Option 1</label>
      <br />

      <input
        type="checkbox"
        id="option2"
        name="option2"
        value="Option2"
        onChange={(e) => console.log(e.target.name, e.target.checked)}
      />
      <label htmlFor="option2">Option 2</label>
      <br />

      <Button buttonText="Submit" />
    </>
  );
}

export default Register;
