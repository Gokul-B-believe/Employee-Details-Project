import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios';
import Post from './PPost';
import EditUser from './EditUser';
import Popup from 'reactjs-popup';
import Content from './content';

function App() {
  const [users, setUsers] = useState([]);
  const [load, setLoad] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setLoad(true)
        setUsers(response.data);
        setLoad(false)
      });
  }, []);



  const deleteuser = (id) => {
    axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(() => {
        setUsers(users.filter(user => user.id !== id));
      });
  }

  const handleEdit = (user) => {
    setEditingUser(user);
  }

  const handleCloseEdit = () => {
    setEditingUser(null);
  }

  return (
    <>
      <div>
        <div className='header'>
          <h2>Employee Details</h2>
          <Popup trigger={<button className='btn-add'>Add User</button>} model nested>
            {
              close => (<div className='username'>
                < Post users={users} setUsers={setUsers} />
                <div className='name'>
                  <button className='btn-back' onClick={() => close()}>Back</button>
                </div>
              </div>)
            }</Popup>
        </div >
        
        {/* Edit User Popup */}
        {editingUser && (
          <Popup open={!!editingUser} onClose={handleCloseEdit} modal nested>
            {close => (
              <div className='username'>
                <EditUser 
                  user={editingUser} 
                  users={users} 
                  setUsers={setUsers} 
                  onClose={() => {
                    close();
                    handleCloseEdit();
                  }} 
                />
              </div>
            )}
          </Popup>
        )}
        {load ? <div><Content /></div> :
          < div className='con' >
            <table border={1} cellPadding={5} cellSpacing={5} >
              <thead>
                <tr>
                  <th>S.No</th>
                  <th>Name</th>
                  <th>UserName</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Editing</th>
                  <th>Delete</th>
                </tr>
              </thead>
              <tbody>{(
                users.map((user) =>
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.username}</td>
                    <td>{user.email}</td>
                    <td>{user.phone}</td>
                    <td>
                      <button className='btn-blue' onClick={() => handleEdit(user)}>Edit</button>
                    </td>
                    <td>
                      <button
                        className='btn-red' onClick={() => deleteuser(user.id)}>Delete</button>
                    </td>
                  </tr>
                )
              )}
              </tbody>
            </table >
          </div >}
      </div >
    </>
  )
}

export default App;
