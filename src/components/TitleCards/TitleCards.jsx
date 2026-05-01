import { useEffect, useRef, useState } from 'react'
import './TitleCards.css'
import { Link } from 'react-router-dom'

const TitleCards = ({ title, category }) => {

  const [apiData, setApiData] = useState([])
  const cardsRef = useRef()

  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjYzMxZGM4OTlmNjY3ODYzMWU4ZWE3NTg2MmQ5MmM4NCIsIm5iZiI6MTc3NjY4Mzc1MS4zNjMwMDAyLCJzdWIiOiI2OWU2MGFlNzJjYzNjZjFhMzcyNWJmNTYiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.Bp7L6xoT8dqaWonRWnTwHpjMUNEYv8_I2p1zWMR6K04'
  }
};

  const handleWheel = (event) => {
    event.preventDefault()
    cardsRef.cuseusrrent.scrollLeft += event.deltaY
  }

  useEffect(() => {

    fetch(`https://api.themoviedb.org/3/movie/${category ? category : "now_playing"}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results || []))
  .catch(err => console.error(err));

    const currentRef = cardsRef.current

    if (currentRef) {
      currentRef.addEventListener('wheel', handleWheel)
    }

    return () => {
      if (currentRef) {
        currentRef.removeEventListener('wheel', handleWheel)
      }
    }

  }, [category])

  return (
    <div className='title-cards'>

      <h2>{title ? title : 'Popular on Netflix'}</h2>

      <div className="card-list" ref={cardsRef}>

        {apiData.map((card) => (
          <div className="card-wrapper" key={card.id}>

            {/*   NOW GOES TO MOVIE DETAIL PAGE */}
            <Link to={`/movie/${card.id}`} className="card">

               <img
                src={`https://image.tmdb.org/t/p/w500${card.backdrop_path}`}
                alt={card.original_title}
              />

              <p>{card.original_title}</p>

            </Link>

          </div>
        ))}

      </div>

    </div>
  )
}

export default TitleCards