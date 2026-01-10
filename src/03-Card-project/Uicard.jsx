import React from 'react'
import {Bookmark} from 'lucide-react'

const Uicard = (parse) => {
  return (
   
    <div className='Uicard'>

      <div className="imgd">
      <img src= {parse.img} alt="" /> 
      
      <button> Save <Bookmark size={18}/> </button>
      </div>

      <div className="name">
        <h3>{parse.name}</h3>
        <p>{parse.days}</p>
      </div>

      <h2>{parse.designation}</h2>
      
      <div className="button">
        <button>{parse.jobtype}</button>
        <button>{parse.mode}</button>
      </div>

       <div className="value">
        <h2>{parse.payout}</h2>
        <button>Apply now</button>
       </div>
       <p>{parse.jobarea}</p>

    </div>
    
  )
}

export default Uicard