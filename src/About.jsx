import React from 'react'
import { useLocation } from 'react-router-dom'
 
const About = (movie) => {
  let location=useLocation()
  let data=location.state
  console.log(data)
  return (
    <div className='FF'>
      <img src={data.image.medium} alt=''/>
      <div className='HH'>
      <div>{data.languge}</div>
      <div>{data.type}</div>
      <div>{data.summary}</div>
      </div>
    </div>
  )
}

export default About
