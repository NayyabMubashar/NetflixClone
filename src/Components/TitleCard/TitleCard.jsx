import React, { useEffect, useRef, useState } from 'react'
import './TitleCard.css'
import cards_data from '../../assets/cards/Cards_data'
import { Link } from 'react-router-dom'

const TitleCard = ({title,category}) => {

const [apiData,setApiData]=useState([])
  const cardRef=useRef();
const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI5MWExNmVhYjA5YzM2MjhjMTA1MDQyZGJlZTQ1MThjOSIsIm5iZiI6MTc2ODQ2NDk5MC4yNjgsInN1YiI6IjY5NjhhMjVlNDAxMjVlMzhjZmU1NmE1ZCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.CXZDS3h8zUjn3RWompO9ai4A1qulZbnQOTtcoJh_sRM'
  }
};


  const handelWheel=(event)=>{
event.preventDefault();
cardRef.current.scrollleft += event.deltaY
  }

  useEffect(()=>{

    fetch(`https://api.themoviedb.org/3/movie/${category ? category : "now_playing"}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results))
  .catch(err => console.error(err));

cardRef.current.addEventListener('wheel ',handelWheel)
  },[])

  return (
    <div className='titlecards'>
      <h2>{title?title:'Popular on Netflix'}</h2>
      <div className="card-list" ref={cardRef}>
        {
          apiData.map((card,index)=>{
            return(
            <Link  to={`/player/${card.id}`} className='card' key={index}>
            <img src={`https://image.tmdb.org/t/p/w500` + card.backdrop_path} alt=''/>
            <p>{card.original_title}</p>
              </Link>

           ) })
        }
      </div>
    </div>
  )
}

export default TitleCard
