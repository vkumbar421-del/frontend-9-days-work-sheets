import React from 'react'

const Navbar = () => {
  return (
    <div>
      <div className='main-nav'>

        <div>
          <img className='logo-style' src="https://www.meesho.com/assets/svgicons/meeshoLogo.svg" alt="logo" />
        </div>

        <div className='nav-info'>
          <ul>
            <li><input type="text" placeholder='Search your products?' /></li>
            <li>Become a suplier</li>
            <li>Investor Relations</li>
            <li>🦁</li>
            <li>🛒</li>
            <div >
             
                <li><button className='Login-page' onClick="Login">Login</button> </li>
            </div>
           
            
          </ul>

        
        </div>

      </div>
    </div>
  )
}

export default Navbar