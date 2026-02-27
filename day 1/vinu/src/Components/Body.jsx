import React from 'react'

const Body = ({img,resname,price}) => {
  return (
    <div>
      <div>
        <div style={{height:"60vh",width:"15vw",background:"lightpink",borderRadius:"20px",padding:"20px",textAlign:"10px 10px 10px #928989", marginLeft:"20px"}}>
<img src={img} alt=""style={{height:"25vh",width:"15vw", marginleft:"10px"}} />
<h4 style={{textAlign:"center"}}>{resname}</h4>
<p style={{textAlign:"center"}}>min order value is a {price}</p>
<p style={{textDecoration:"underline",color:"white",textAlign:"center"}}>view details</p>
<button style={{backgroundcolor:"black",borderRadius:"20px",color:"black",border:"none",padding:"5px 20px",alignItems:"center"}}>Apply offer</button>
  </div>



 </div>
 </div>

  )
}        
  

export default Body