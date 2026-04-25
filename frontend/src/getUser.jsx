import axios from 'axios'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import './getUser.css'
const GetUser = () => {
    const [users, setUsers] = useState([])
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get("http://localhost:4000/api/users");
                setUsers(response.data)
            } catch (error) {
                console.log("Error while fetching data", error);
            }
        }
        fetchData();
    }, [])
    const deleteUser = async (userId) => {
  try {
    const response = await axios.delete(
      `http://localhost:4000/api/delete/user/${userId}`
    );

    // Update UI
    setUsers((prevUsers) =>
      prevUsers.filter((user) => user._id !== userId)
    );

    // Show toast message
    toast.success(response.data.message, {
      position: "top-right",
    });

  } catch (error) {
    console.log(error);

    toast.error("Failed to delete user", {
      position: "top-right",
    });
  }
};


    return (
        <div className='UserTable'>
            <Link to={"/add"} className='btn btn-primary'>Add User <i className="fa-solid fa-user-plus"></i>
            </Link>
            <table className='table table-bordered'>
                <thead>
                    <tr>
                        <th scope='col'>S.No.</th>
                        <th scope='col'>Name</th>
                        <th scope='col'>Email</th>
                        <th scope='col'>Address</th>
                        <th scope='col'>Action</th>
                    </tr>
                </thead>
                <tbody>

                    {users?.map((user, index) => {
                        return (
                            <tr key={user._id}>
                                <td>{index + 1}</td>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>{user.address}</td>
                                <td className='actionButton'>
                                    <Link to={"/update/" + user._id} className=' btn btn-info btn-sm'>
                                        <i className="fa-solid fa-pen-to-square"></i>
                                    </Link>
                                    <Link onClick={()=>deleteUser(user._id)} type="button" className="btn btn-danger btn-sm">
                                        <i className="fa-solid fa-trash"></i>
                                    </Link>
                                </td>
                            </tr>
                        )
                    })}

                </tbody>
            </table>
        </div>
    )
}

export default GetUser