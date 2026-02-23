import { useState, useEffect } from 'react'
import './App.css'

function App() {

  const [users, setUsers] = useState([])

  // fetch users
  useEffect(() => {
    fetch('https://dummyjson.com/users')
      .then((res) => res.json())
      .then((data) => setUsers(data.users))
      .catch((err) => console.log(err))
  }, [])

  // open profile image in new tab
  const openImage = (url) => {
    window.open(url, "_blank")
  }

  return (
    <div className="container">

      <h2 className="title">Users Profile List</h2>

      <table className="product-table">

        <thead>
          <tr>
            <th>ID</th>
            <th>Profile</th>
            <th>Name</th>
            <th>Age</th>
            <th>Email</th>
            <th>Phone</th>
            <th>City</th>
            <th>Company</th>
          </tr>
        </thead>

        <tbody>

          {users.map((user) => (

            <tr key={user.id}>

              <td>{user.id}</td>

              <td>
                <img
                  src={user.image}
                  alt={user.firstName}
                  className="product-img"
                  onClick={() => openImage(user.image)}
                  style={{ cursor: "pointer" }}
                />
              </td>

              <td>
                {user.firstName} {user.lastName}
              </td>

              <td>{user.age}</td>

              <td>{user.email}</td>

              <td>{user.phone}</td>

              <td>{user.address.city}</td>

              <td>{user.company.name}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  )
}

export default App