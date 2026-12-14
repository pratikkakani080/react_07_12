import React from "react";
import { useParams, useSearchParams } from "react-router";
import { BLOGS } from "../../utils/data";

function BlogDetails() {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const params = useParams();
  const blog = BLOGS.find((el) => el.id === Number(params.id || id))

  return (
    <>
    <h3>{blog?.title}</h3>
    <p>{blog?.desc}</p>
    <p>{blog?.author}</p>
    </>
  );
}

export default BlogDetails;
