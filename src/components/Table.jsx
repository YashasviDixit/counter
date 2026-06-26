import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers, getIsUsersFailed, getIsUsersLoading, getUsers } from "../features/table/table";

function Table() {
  const dispatch = useDispatch();

  const users = useSelector(getUsers);
  const isLoading = useSelector(getIsUsersLoading);
  const isError = useSelector(getIsUsersFailed);

  // useEffect(() => {
  //   // dispatch
  //   dispatch(fetchUsers());
  // },[]);




useEffect(()=>{
  if(users.length===0){
  // useEffect(() => {
  //   // dispatch
  //   dispatch(fetchUsers());
 
    dispatch(fetchUsers());
  }
},[dispatch,users.length])


  console.log('users = ', users);

  if(isLoading) return <h3>Loading....</h3>
  if(isError) return <h3>Something went wrong....</h3>

  return (
    <table border="1">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Email</th>
        </tr>
      </thead>

      <tbody>
        {users.map((user) => (
          <tr key={user.id}>
            <td>{user.id}</td>
            <td>{user.name}</td>
            <td>{user.email}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default Table;

