// import { apiClient } from "../Services/apiClient"
// import { getUsers } from "../Services/userService"

import { useEffect, useState } from "react"
import { getUsers } from "../Services/userService";
import { Link } from "react-router-dom";
import Loading from "../components/Loading";
import Error from "../components/Error";
import UserCard from "../components/UserCard";

// console.log(await apiClient("/users"));
// console.log(await getUsers({limit: 50}));


function Users() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController;
    async function userLoad(){
      try{
        setLoading(true);
        setError("");

        const data = await getUsers({limit: 10, signal: controller.signal});
        setUsers(data.users);
        console.log(data.users);
      }catch(error){
        setError(error.message);
      }finally{
        setLoading(false);
      }
    }
    userLoad();
  }, []);

  return (
    
    <section className="user">
      <h1>User List and Profile</h1>
      {loading && <Loading/>}
      {error && <Error error={error}/>}
      <article className="user-list">
        {users.map((user) => (
          <Link to={`/users/${user.id}`} key={user.id}>
            <UserCard user={user}/>
          </Link>
        ))}
      </article>
    </section>
  )
}

export default Users