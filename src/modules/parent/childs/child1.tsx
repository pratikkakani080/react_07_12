import React, { useEffect } from "react";
import Button from "../../../component/button";
import { useNavigate } from "react-router";
import SubChild1 from "./subChilds/subChild1";

function Child1({ data, callBk, setValue }) {
  //   console.log("log from child1", data);
  const data1 = "data from child1";
  const navigate = useNavigate();

  useEffect(() => {
    callBk(data1);
    setValue(data1);
  }, []);

  return (
    <div>
      Child1
      <Button
        onButtonClick={() => {
          navigate("/");
        }}
      />
      <SubChild1 />
    </div>
  );
}

export default Child1;
