// import { getUsersById } from "../Services/userService"
// console.log(await getUsersById({id: 5}));

import { useEffect, useState } from "react"
import { getUsersById } from "../Services/userService";
import { useNavigate, useParams } from "react-router-dom";


function UserDetail() {
  const {id} = useParams();
  const back = useNavigate();
  const [userDetail, setUserDetail] = useState([]);
  const [errorDetail, setErrorDetail] = useState("");
  const [loadingDetail, setLoadingDetail] = useState(false);

  useEffect(() => {
    const controller = new AbortController;
    async function detailLoad(){
      try{
        setLoadingDetail(true);
        setErrorDetail("");

        const data = await getUsersById({id, signal: controller.signal});
        setUserDetail(data);
        console.log(data);
      }catch(error){
        setErrorDetail(error.message);
      }finally{
        setLoadingDetail(false);
      }
    }

    detailLoad();
  }, [id]);

  return (
    <article className="detail-container" >
      <div className="img-detail">
        <button onClick={() => back(-1)}> ← Back</button>
        <img src={userDetail.image} alt={userDetail.firstName} />
      </div>
      <div className="content-detail">
        <h2>FirstName: {userDetail.firstName}</h2>
        <p><strong>Email:</strong> {userDetail.email}</p>
        <p><strong>phone:</strong> {userDetail.phone}</p>
        <p><strong>address city:</strong> {userDetail.address?.city}</p>
        <p><strong>company:</strong> {userDetail.company?.name}</p>
      </div>
    </article>
  )
}

export default UserDetail