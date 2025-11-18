import './App.css'
function Card(props) {
  return (
    <div className="card">
      <img src={props.img} alt="sample"/>
      <h2 className='title'>{props.title}</h2>
      <p className='text'>{props.text}</p>
    </div>

  );
}
export default Card;