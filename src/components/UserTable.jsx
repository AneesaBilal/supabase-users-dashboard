function UserTable({ users }) {
  if (users.length === 0) {
    return (
      <div className="no-data">
        <h3>No users found.</h3>
      </div>
    );
  }

  const columns = Object.keys(users[0]);

  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column}>
                {column.replaceAll("_", " ").toUpperCase()}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {users.map((user, index) => (
            <tr key={user.id || index}>
              {columns.map((column) => (
                <td key={column}>
                  {String(user[column])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserTable;