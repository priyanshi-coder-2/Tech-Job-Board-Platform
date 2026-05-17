import React from 'react'
import Cards from './components/Cards.jsx'
const jobOpenings = [
  {
    brandlogo: "https://tse3.mm.bing.net/th/id/OIP.DoYuESoRecI9l-vyqdrEnQHaE-?pid=Api&P=0&h=180",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full-time",
    tag2: "Junior Level",
    pay: "$45/hr",
    location: "Bangalore, India"
  },
  {
    brandlogo: "https://tse1.mm.bing.net/th/id/OIP.mzp7qjNYxT5a1WBZG52e0AHaHI?pid=Api&P=0&h=180",
    companyName: "Meta",
    datePosted: "2 days ago",
    post: "React Developer",
    tag1: "Full-time",
    tag2: "Mid Level",
    pay: "$50/hr",
    location: "Hyderabad, India"
  },
  {
    brandlogo: "https://i.pinimg.com/originals/01/ca/da/01cada77a0a7d326d85b7969fe26a728.jpg",
    companyName: "Amazon",
    datePosted: "1 week ago",
    post: "Software Development Engineer",
    tag1: "Full-time",
    tag2: "Junior Level",
    pay: "$48/hr",
    location: "Chennai, India"
  },
  {
    brandlogo: "https://tse2.mm.bing.net/th/id/OIP.b-DpMyYpfVopNiwdcMMkuQHaE8?pid=Api&P=0&h=180",
    companyName: "Apple",
    datePosted: "3 days ago",
    post: "iOS Developer",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: "$70/hr",
    location: "Cupertino, USA"
  },
  {
    brandlogo: "https://tse1.mm.bing.net/th/id/OIP.Of2MrfKXGN1chuR1adiytQHaHa?pid=Api&P=0&h=180",
    companyName: "Netflix",
    datePosted: "10 days ago",
    post: "Backend Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: "$80/hr",
    location: "Los Angeles, USA"
  },
  {
    brandlogo: "https://tse3.mm.bing.net/th/id/OIP.7IgX6OczyQrC3djWBE8xnwHaHa?pid=Api&P=0&h=180",
    companyName: "Microsoft",
    datePosted: "6 days ago",
    post: "Cloud Engineer",
    tag1: "Full-time",
    tag2: "Mid Level",
    pay: "$55/hr",
    location: "Noida, India"
  },
  {
    brandlogo: "https://tse2.mm.bing.net/th/id/OIP.tBxqXYGufdbsXBFIzBRm-wHaHa?pid=Api&P=0&h=180",
    companyName: "Adobe",
    datePosted: "4 days ago",
    post: "UI/UX Engineer",
    tag1: "Full-time",
    tag2: "Junior Level",
    pay: "$42/hr",
    location: "Bangalore, India"
  },
  {
    brandlogo: "https://clipground.com/images/uber-logo-png.jpg",
    companyName: "Uber",
    datePosted: "2 weeks ago",
    post: "Data Engineer",
    tag1: "Full-time",
    tag2: "Mid Level",
    pay: "$60/hr",
    location: "San Francisco, USA"
  },
  {
    brandlogo: "https://www.lodge-coco.com/wp-content/uploads/2020/03/Couleur-logo-Airbnb.jpg",
    companyName: "Airbnb",
    datePosted: "8 days ago",
    post: "Full Stack Developer",
    tag1: "Contract",
    tag2: "Senior Level",
    pay: "$65/hr",
    location: "Remote"
  },
  {
    brandlogo: "https://tse1.mm.bing.net/th/id/OIP.0ZzsExBLkRl3AduCcB-irgHaEK?pid=Api&P=0&h=180",
    companyName: "X (Twitter)",
    datePosted: "3 weeks ago",
    post: "Platform Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: "$75/hr",
    location: "New York, USA"
  }
]
  
const App = () => {
  return (
    <div className='parent'>
      
     {jobOpenings.map((job) => {
       return <Cards brandlogo={job.brandlogo} companyName={job.companyName}  dateposted={job.datePosted} post={job.post} tag1={job.tag1} tag2={job.tag2} pay={job.pay} location={job.location}/>

     })}
     

      
    </div>

  )
}

export default App
