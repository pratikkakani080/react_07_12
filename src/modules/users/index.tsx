import React, { useState } from "react";
import { getItemFromStore, toLocalStore } from "../../utils";
import Button from "../../component/button";
import { useNavigate } from "react-router";

function Users() {
  const navigate = useNavigate();
  const [users, setUsers] = useState(getItemFromStore("users") || []);

  const handleDelete = (id) => {
    const ans = confirm("Are you sure you want to delete this data?");
    if (ans) {
      const updatedUsers = users.filter((el) => el.id !== id);
      toLocalStore("users", updatedUsers);
      setUsers(updatedUsers);
    }
  };

  return (
    <table border={1} style={{ borderCollapse: "collapse" }}>
      <caption>Employee Details</caption>
      <thead>
        <tr>
          <th>First Name</th>
          <th>Last Name</th>
          <th>Email</th>
        </tr>
      </thead>
      <tbody>
        {users.map((el) => {
          return (
            <tr>
              <td>{el.fName}</td>
              <td>{el.lName}</td>
              <td>{el.email}</td>
              <td>
                <Button
                  buttonText="Edit"
                  onButtonClick={() => navigate(`/register?id=${el.id}`)}
                />
              </td>
              <td>
                <Button
                  buttonText="Delete"
                  onButtonClick={() => handleDelete(el.id)}
                />
              </td>
            </tr>
          );
        })}
      </tbody>
      <tfoot>
        <tr>
          <td colSpan={3}>Data as of 2024</td>
        </tr>
      </tfoot>
    </table>
  );
}

export default Users;
