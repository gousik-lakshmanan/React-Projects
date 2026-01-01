import { useState } from "react";

export const ProForm = () => {
  const [user, setUser] = useState({
    name: "Gousik",
    age: 19,
    gender: "Male",
    isMarried: false
  });

  return (
    <>
      <h2>User Profile</h2>

      <table>
        <tbody>
          <tr>
            <td>Name:</td>
            <td>{user.name}</td>
          </tr>
          <tr>
            <td>Age:</td>
            <td>{user.age}</td>
          </tr>
          <tr>
            <td>Gender:</td>
            <td>{user.gender}</td>
          </tr>
          <tr>
            <td>Married:</td>
            <td>{user.isMarried ? "Yes" : "No"}</td>
          </tr>
        </tbody>
      </table>

      {/* Name */}
      <input
        type="text"
        placeholder="Full name"
        value={user.name}
        onChange={(e) =>
          setUser({ ...user, name: e.target.value })
        }
      />

      {/* Age */}
      <input
        type="number"
        placeholder="Age"
        value={user.age}
        onChange={(e) =>
          setUser({ ...user, age: e.target.value })
        }
      />

      {/* Gender */}
      <div className="gender">
        <label>
          <input
            type="radio"
            name="gender"
            value="Male"
            checked={user.gender === "Male"}
            onChange={(e) =>
              setUser({ ...user, gender: e.target.value })
            }
          />
          Male
        </label>

        <label>
          <input
            type="radio"
            name="gender"
            value="Female"
            checked={user.gender === "Female"}
            onChange={(e) =>
              setUser({ ...user, gender: e.target.value })
            }
          />
          Female
        </label>
      </div>

      {/* Married */}
      <label>
        <input
          type="checkbox"
          checked={user.isMarried}
          onChange={(e) =>
            setUser({ ...user, isMarried: e.target.checked })
          }
        />
        Is Married
      </label>
    </>
  );
};
