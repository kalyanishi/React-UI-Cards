import React from 'react'
import Uicard from './03-Card-project/Uicard';
import Amazon from './assets/image/Amazon.png';
import Google from './assets/image/Google.png';
import Dribble from './assets/image/Dribble.png';
import Figma from './assets/image/Figma.png';
import Airbnb from './assets/image/Airbnb.png';
import Apple from './assets/image/Apple.png';


const App = () => {
  return (
    <div className='parent'>
      
      <Uicard img = {Amazon} name = 'Amazon' days = '5 days ago' designation = 'Senior UI/UX Designer' jobtype = 'Part-Time' mode='Senior Level' payout='$120/hr' jobarea='Mumbai,India'/>

       <Uicard img = {Google} name = 'Google' days = '30 days ago' designation = 'Graphic Designer' jobtype = 'Part-Time' mode='Flexible Schedule' payout='$150-220k' jobarea='Kochi,India'/>

       <Uicard img = {Dribble} name = 'Dribble' days = '18 days ago' desiganation = 'Senior Motion Designer' jobtype = 'Contract' mode='Remote' payout='$85/hr' jobarea='Chennai,India'/>

       <Uicard img = {Figma} name = 'Figma' days = '5 days ago' designation = 'UX Designer' jobtype = 'Full-Time' mode='In office' payout='$200-250k' jobarea='Bangalore,India'/>

       <Uicard img = {Airbnb} name = 'Airbnb' days = '5 days ago' designation = 'Junior UI/UX Designer' jobtype = 'Contract' mode='Remote' payout='$100/hr' jobarea='Delhi,India'/>

       <Uicard img = {Apple} name = 'Apple' days = '5 days ago' designation = 'Graphic Designer' jobtype = 'Full-Time' mode='Flexible Schedule' payout='$85-120k' jobarea='Kerala,India'/>
      
    </div>
  )
}

export default App
