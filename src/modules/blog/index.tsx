import React from "react";
import { BLOGS } from "../../utils/data";
import Button from "../../component/button";
import { useNavigate } from "react-router";

function Blogs() {
  const navigate = useNavigate();
  return (
    <div>
      {BLOGS.map((el) => (
        <div key={el.id}>
          <h3>{el.title}</h3>
          <p>{el.desc}</p>
          <p>{el.author}</p>
          <Button
            buttonText="View"
            onButtonClick={() => navigate(`/blogDetails/${el.id}`)}
          />
        </div>
      ))}
    </div>
  );
}

export default Blogs;
