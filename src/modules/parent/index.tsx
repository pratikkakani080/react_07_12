import React, { useState } from "react";
import Child1 from "./childs/child1";
import Child2 from "./childs/child2";

function Parent() {
  const data = "data from parent";
  const [state, setState] = useState('')
  console.log("log from parent", state);
  return (
    <div>
      <Child1
        data={data}
        callBk={(arg) => {
        //   console.log("log from parent", arg);
        }}
        setValue={setState}
      />
      <Child2 value={state} />
    </div>
  );
}

export default Parent;
