import React from 'react'


const Card = (props) => {
  return (
    <div className='card'>
      <div className="circle">
        <img src={props.elem.image} alt="" />
      </div>
      <h1>{props.elem.user}</h1>
      <h2>{props.elem.jobRole}</h2>
      <p>{props.elem.jobDesc}</p>
      <button onClick={()=>{
        props.handleRemove(props.idx);
      }} className='remove'>Remove User</button>
    </div>
  )
}

export default Card