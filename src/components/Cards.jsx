import React from 'react'
import {Bookmark} from 'lucide-react'

const Cards = (props) => {
  return (
    <div className='card'>
            <div className='img1'>
              <img src={props.brandlogo}></img>
              <button className='b1'>save<Bookmark size={15}/> </button>
              
            </div>
            <div className='center'>
              <h3>{props.companyName} <span>{props.dateposted}</span></h3>
              <h2>{props.post}</h2>
              <div className='sub1'>
                <h4> {props.tag1}</h4>
                <h4> {props.tag2}</h4>
              </div>
    
            </div>
            <div className='bottom'>
              <div>
                <h1>{props.pay}</h1>
                <p>{props.location}</p>
              </div>
               
                <button className='b2'>Apply Now</button>
              
    
            </div>
           
    
          </div>
  )
}

export default Cards
