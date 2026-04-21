import React from "react";

function UserAdd() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [age, setAge] = React.useState("");

  const CreateUser = async () => {
    let url = "http://localhost:3000/user";

    let response = await fetch(url, {
      method: "POST",
      body: JSON.stringify({
        name,
        email,
        age,
      }),
    });
    response = await response.json();
    console.log(response);
  };

  return (
    <div>
      <h1>Add New User</h1>
      <input
        type="text"
        placeholder="Enter user name"
        onChange={(e) => setName(e.target.value)}
        value={name}
      />
      <br></br>
      <br></br>
      <input
        type="email"
        placeholder="Enter user email"
        onChange={(e) => setEmail(e.target.value)}
        value={email}
      />
      <br></br>
      <br></br>
      <input
        type="text"
        placeholder="Enter your Age"
        onChange={(e) => setAge(e.target.value)}
        value={age}
      />
      <br></br>
      <br></br>
      <button onClick={CreateUser}>Add User</button>
    </div>
  );
}

export default UserAdd;
