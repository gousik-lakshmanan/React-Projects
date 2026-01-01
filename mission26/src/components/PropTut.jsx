import PropTypes from "prop-types";

export const PropTut = ({
  name = "Unknown Student",
  age = 0,
  grade = "Not Assigned",
  isMarried = false
}) => {
  return (
    <div className="student">
      <table>
        <tbody>
          <tr>
            <th>Name</th>
            <td>{name}</td>
          </tr>
          <tr>
            <th>Age</th>
            <td>{age}</td>
          </tr>
          <tr>
            <th>Grade</th>
            <td>{grade}</td>
          </tr>
          <tr>
            <th>Married</th>
            <td>{isMarried ? "Yes" : "No"}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

PropTut.propTypes = {
  name: PropTypes.string,
  age: PropTypes.number,
  grade: PropTypes.string,
  isMarried: PropTypes.bool,
};
