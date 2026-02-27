import React from 'react'

const Footer = () => {
  return (
    <div>
     
     <div className='footer-card'>

        <div>
          <img className='meesho-logo' src="https://static.vecteezy.com/system/resources/previews/056/850/857/non_2x/meesho-app-icon-on-transparent-background-free-png.png" alt="swiggylogo" />
        </div>

        <div>
         
          <ul style={{listStyle:"none"}}>
            <li> <h3>Company</h3></li>
            <li>About us</li>
            <li>Carrer</li>
            <li>Team</li>
            <li>Conatct us</li>
          </ul>
        </div>


        <div>
          <ul style={{listStyle:"none"}}>
            <li><h3>Legal</h3></li>
            <li>Terms & Conditions</li>
            <li>Cookkies policys</li>
            <li>patner with us</li>
          </ul>
        </div>
        <div>
          <ul style={{listStyle:"none"}}>
            <li><h3>Conatct</h3></li>
            <li>654888755</li>
            <li>meesho@123gamil.com</li>
            
          </ul>
        </div>
     </div>
    </div>
  )
}

export default Footer