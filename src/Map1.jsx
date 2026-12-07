import React from 'react';

function Student({name,age}){
  return(
    <div>
      <h2>{name}</h2>
      <p>Age:{age}</p>
    </div>
  );
}

function Map(){
  const name =["ashwin","sri","eswar","ashwin","sri","eswar"];
  return{
    <div>
    {name.map((item,index)=>{
      return <p key={index}>{index}{item}</p>
    })}
    </div>
  }
}
export default Map1