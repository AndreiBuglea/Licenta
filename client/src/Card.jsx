
function Card({ name, email}) {

  return (
    <div className="card">
      <h2 className="card-title">{name}</h2>
      <p className="card-text">{email}</p>
    </div>
  );
}

export default Card;
