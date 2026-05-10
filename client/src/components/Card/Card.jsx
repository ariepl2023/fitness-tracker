import React from "react";

function Card(props) {
  return (
    <div className="card">
      <h2>{props.title}</h2>
      <p>{props.value}</p>
      {props.subtitle && <p>{props.subtitle}</p>}
    </div>
  );
}
export default Card;
