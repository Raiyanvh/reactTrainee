import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [users, setUsers] = useState([]);
  const [gender, setGender] = useState(() => {
    const value = new URLSearchParams(window.location.search).get('gender');
    return value === 'male' || value === 'female' ? value : 'all';
  });
  const [search, setSearch] = useState(() => (
    new URLSearchParams(window.location.search).get('search') || ''
  ));

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loading(){
      try{
        setLoading(true);
        setError("");

        const response = await fetch('https://dummyjson.com/users?limit=30');

        if(!response.ok){
          throw new Error(`Request Status: ${response.status}`)
        }

        const data = await response.json();
        setUsers(data.users);
      }catch(error){
        setError(error.message);
      }finally{
        setLoading(false);
      }
    }
    loading();
  }, []);

  function handleFilter(event){
    const value = event.target.value;
    setGender(value);

    const url = new URL(window.location.href);
    if (value === 'all') {
      url.searchParams.delete('gender');
    } else {
      url.searchParams.set('gender', value);
    }
    window.history.pushState({}, '', url);
  }

  function handleSearch(event){
    const value = event.target.value;
    setSearch(value);

    const url = new URL(window.location.href);
    if (value) {
      url.searchParams.set('search', value);
    } else {
      url.searchParams.delete('search');
    }
    window.history.pushState({}, '', url);
  }

  const filteredUsers = users.filter(user => {
    const isGenderMatch = gender === 'all' || user.gender === gender;
    const searchValue = search.trim().toLowerCase();
    const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();
    const isSearchMatch = searchValue === '' ||
      fullName.includes(searchValue) ||
      user.firstName.toLowerCase().includes(searchValue) ||
      user.lastName.toLowerCase().includes(searchValue);
    return isGenderMatch && isSearchMatch;
  });

  return(
    <>
      <section className="container">
        <h1>Filter in the URL</h1>
        <form className="dropdown" onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="gender">Gender: </label>
          <select id="gender" value={gender} onChange={handleFilter}>
            <option value="all">All</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
          <label htmlFor="search">Search: </label>
          <input
            id="search"
            type="text"
            value={search}
            onChange={handleSearch}
            placeholder="Search by name"
          />
        </form>
        {loading && <p>Loading...</p>}
        {error && <p>{error}</p>}
        <div className="user-grid">
          {filteredUsers.map(user => (
            <div className="card-user" key={user.id}>
              <div className="contain">
                {user.gender.toUpperCase()}
              </div>
              <div className="content">
                <h3>{user.firstName} {user.lastName}</h3>
                <p>{user.age}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export default App
