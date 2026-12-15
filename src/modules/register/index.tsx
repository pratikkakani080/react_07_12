import React, { useEffect, useState } from "react";
import Button from "../../component/button";
import LabelledInput from "../../component/input";
import { getItemFromStore, toLocalStore } from "../../utils";
import { toast } from "react-toastify";
import { useNavigate, useSearchParams } from "react-router";
import { v4 as uuidv4 } from "uuid";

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
    type: "email",
    name: "email",
    id: "contact-email",
    label: "Email",
    hidden: false,
  },
  {
    type: "password",
    name: "password",
    id: "password",
    label: "Password",
    hidden: false,
  },
  {
    type: "password",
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
  language: "",
};

function Register() {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const navigate = useNavigate();
  const [userInfo, setuserInfo] = useState(INITUSER);
  const [errs, setErrs] = useState({});

  useEffect(() => {
    const users = getItemFromStore("users") || [];
    const editedUser = users?.find((el) => el.id === id);
    setuserInfo(editedUser);

    return () => {
      // only runs on unmounting
      // clean up function
    }
  }, [id]);

  const handleChange = (e) => {
    const { type, name, value, checked } = e.target;
    setuserInfo({ ...userInfo, [name]: type === "checkbox" ? checked : value });
    setErrs({ ...errs, [name]: "" });
  };

  const isFormValid = () => {
    let isValid = true;
    let errors = {};

    if (!userInfo.fName || !userInfo.fName.trim()) {
      errors.fName = "first name is mandatory";
      isValid = false;
    }
    if (!userInfo.lName || !userInfo.lName.trim()) {
      errors.lName = "last name is mandatory";
      isValid = false;
    }
    if (!userInfo.email || !userInfo.email.trim()) {
      errors.email = "email is mandatory";
      isValid = false;
    }
    if (!userInfo.password || !userInfo.password.trim()) {
      errors.password = "password is mandatory";
      isValid = false;
    }
    if (!userInfo.confirmPassword || !userInfo.confirmPassword.trim()) {
      errors.confirmPassword = "confirm password is mandatory";
      isValid = false;
    }
    if (userInfo.password !== userInfo.confirmPassword) {
      errors.confirmPassword = "password and confirm password should match";
      isValid = false;
    }

    setErrs(errors);
    return isValid;
  };

  const handleClick = () => {
    if (isFormValid()) {
      const storedUsers = getItemFromStore("users") || [];
      if (id) {
        // edit flow
        let users = storedUsers.map((el) => (el.id === id ? userInfo : el));
        toLocalStore("users", users);
      } else {
        // let users = [ ...storedUsers ]
        let users = storedUsers?.length > 0 ? storedUsers : [];
        userInfo.id = uuidv4();
        // users.push({ ...userInfo, id: uuidv4() });
        users.push(userInfo);
        toLocalStore("users", users);
      }
      setuserInfo(INITUSER);
      navigate("/users");
    } else {
      toast.error("Please fill out mandatory fields");
    }
  };

  return (
    <>
      {inputs
        .filter((el) => el.hidden === false)
        .map((el, i, arr) => {
          return (
            <p key={el.id}>
              <LabelledInput
                inputType={el.type}
                inputValue={userInfo?.[el.name]}
                inputId={el.id}
                inputLabel={el.label}
                inputName={el.name}
                inputHandleChange={handleChange}
                err={errs?.[el.name]}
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
        checked={!!userInfo?.option1}
      />
      <label htmlFor="option1">Option 1</label>
      <br />

      <input
        type="checkbox"
        id="option2"
        name="option2"
        value="Option2"
        onChange={handleChange}
        checked={!!userInfo?.option2}
      />
      <label htmlFor="option2">Option 2</label>
      <br />

      <legend>Choose a language:</legend>

      <input
        type="radio"
        id="html"
        name="language"
        value="html"
        checked={userInfo?.language === "html"}
        onChange={handleChange}
      />
      <label htmlFor="html">HTML</label>

      <input
        type="radio"
        id="css"
        name="language"
        value="css"
        checked={userInfo?.language === "css"}
        onChange={handleChange}
      />
      <label htmlFor="css">CSS</label>

      <input
        type="radio"
        id="javascript"
        name="language"
        value="javascript"
        checked={userInfo?.language === "javascript"}
        onChange={handleChange}
      />
      <label htmlFor="javascript">JavaScript</label>

      <br />
      <Button buttonText="Submit" onButtonClick={handleClick} />
    </>
  );
}

export default Register;
