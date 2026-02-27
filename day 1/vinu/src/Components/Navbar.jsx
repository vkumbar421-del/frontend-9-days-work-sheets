import React from 'react'
const navbar = () => {
  return (
    <div>
        <div style={{display:'flex',justifyContent:'space-around',boxShadow:'5px 5px 10px grey'}}>
    <div style={{display:'flex',flexDirection:'row',gap:'40px'}}>
 <h1 style={{color:'red',}}>KFC</h1>   
     <h4 style={{paddingTop:'10px'}}> menu</h4>
     <h4 style={{paddingTop:'10px'}}>deals</h4>
 </div>
        <div style={{display:'flex',flexDirection:'row',gap:'40px',}}>
            <h2>😎User</h2>
            <h3 style={{paddingTop:'10px'}}>SignIn</h3>
            <h3 style={{paddingTop:'10px'}}>Cart🛒</h3>
    </div>
</div>
{/*order-button*/}

<div>

<div style={{background:'black',color:'#fff', marginBottom:'20px',gap:'20px',padding:'20px',display:'flex',flexDirection:'row',justifyContent:'center'}}>
    <h3>Let's ORDER FOR DELIVERY PICK UP ,OR DINE-IN</h3>
    <button style={{padding:'0px 30px',background:'red',color:'#fff',borderRadius:'40px',}}> start order</button>    

</div>

</div>
    </div>
  )
}

export default navbar