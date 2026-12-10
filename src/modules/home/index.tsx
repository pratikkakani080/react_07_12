import React, { useState } from "react";
import Button from "../../component/button";

function Home(props) {
  const [state, setState] = useState("state");
  let data = "data";
  console.log(state, data);

  return (
    <div>
      {/* {props.prop1} */}
      {data}<br />
      {state}
      <Button
        buttonWidth={150}
        onButtonClick={() => {
          data = "data updated";
          console.log(data);
          setState("state updated");
        }}
      />
    </div>
  );
}

export default Home;
