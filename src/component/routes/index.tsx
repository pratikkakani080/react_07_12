import React from "react";
import {
  createBrowserRouter,
  Route,
  RouterProvider,
  Routes,
} from "react-router";
import Home from "../../modules/home";
import Register from "../../modules/register";
import Blogs from "../../modules/blog";
import Layout from "../layout";
import BlogDetails from "../../modules/blog/blogDetails";
import Users from "../../modules/users";
import Parent from "../../modules/parent";

function Routing() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        { path: "/", element: <Home /> },
        { path: "/blogs", element: <Blogs /> },
        { path: "/blogDetails/:id", element: <BlogDetails /> },
        { path: "/users", element: <Users /> },
        { path: "/parent", element: <Parent /> },
      ],
    },
    { path: "/register", element: <Register /> },
  ]);
  return (
    <RouterProvider router={router} />
    // <Routes>
    //   <Route path="/" element={<Layout />}>
    //     <Route index element={<Home />} />
    //     <Route path="/blogs" element={<Blogs />} />
    //   </Route>
    //   <Route path="/register" element={<Register />} />
    // </Routes>
  );
}

export default Routing;
