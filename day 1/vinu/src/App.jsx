import React from 'react'

import Navbar from './Components/navbar'
import Body from './Components/Body'
import Footer from './Components/Footer'
const App = () => {
  return (
    <div>
<Navbar/>
<div style={{display:"flex",flexWrap:"wrap",gap:"40px",justifyContent:"center"}}>
<Body img="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/md/CHKZINGER.jpg?ver=77.75" resname="FREE CLASSIC ZINGER" price="399"/>
<Body img="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/sm/ADDCHK99.jpg?ver=77.75" resname="offers"/>
<Body img="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/lg/BIGSAVE.jpg?ver=77.75" resname="Upto 100 off" price="₹599"/>
</div>
<Footer/>




    </div>
  )
}

export default App