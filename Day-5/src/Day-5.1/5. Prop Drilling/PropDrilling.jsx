import { useState } from "react";

function PropDrilling() {
    const [user, setUser] = useState({name: "Asha"});
  return (
    <>
        <h1 className="text-center">5. Prop Drilling</h1>
        <Layout user={user}/>
    </>
  )
}

function Layout({user}){
    return <Sidebar user={user} />
}

function Sidebar({user}){
    return <Profile user={user} />
}

function Profile({user}){
    return <p>Hell, {user.name}</p>
}


export default PropDrilling