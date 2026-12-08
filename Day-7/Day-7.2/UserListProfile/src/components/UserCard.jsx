
function UserCard({user}) {
  return (
    <div className="user-card">
      <div className="img-contain">
        <img src={user.image} alt={user.firstName} />
      </div>
      <div className="content">
        <h2>
          {user.firstName} - {user.lastName}
        </h2>
      </div>
      <div className="badge">{user.gender}</div>
    </div>
  );
}

export default UserCard;
