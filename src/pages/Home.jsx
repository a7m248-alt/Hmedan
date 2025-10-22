import {Link} from 'react-router'
import Gogo from '../assets/Gogo.jpg';
import '../index.css'
import Ahmedan from '../assets/Ahmedan.jpg';
// import Oahmed from '../assets/Oahmed.jpg';
function Home() {
  return (
    <div className='A0'>

    <div className='A1'>
    <div className='A11'>
      <img src={Gogo} alt="" />
    </div>
    <div className='A'>
      <div className='A2'>
       <div className='A21'><Link to="/">EXCALIBUR</Link></div>
        <div className='A22'><Link to="/">Features</Link>
         <Link to="/">Pricing</Link>
         <Link to="/">News</Link>
         <Link to="/">About</Link>
<div className='A23'><button>Contact</button></div> </div>

    </div>
    </div>
    </div>
        <div className='A3'>
          <div className='A31'>
            <button>Al Powered Analysis</button>
          </div>
          <div className='A32'>
            <h1>Unlock The <br/> Power Of Digital <br/> Innovation</h1>
          </div>
          <div className='A33'>
            <p>From automation to analytics, we craft intelligent solutions<br/>
               that help you grow smarter, faster, and stronger in the<br/>
               digital age.</p>
          </div>
<div className='A34'><input type="email" placeholder="Enter email" /> <button>Sign Up Now</button></div>
        </div>
  <div className='A35'> 
    <img src={Ahmedan} alt="" />
    </div>
    <div className='A36'>
      {/* <img src={Oahmed} alt="" /> */}
      </div>
      <div className='A4'> 
        <div>
          <h1>$1000</h1><p>Average monthly<br/>
value delivered</p>
</div> 
<div>
  <h1>120+</h1><p>Projects powered<br/>
from Excalibur</p>
</div> 
<div><h1>98%</h1><p>Client satisfaction<br/>
rate</p>
</div>
</div>

</div>
  )
}

export default Home
