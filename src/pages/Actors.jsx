
import React from 'react'
import Navbar from '../components/Navbar'

function Actors() {

  const actors = [
    {
      name: 'Mohanlal',
      profession: 'Actor',
      description: 'Known for his versatile performances and iconic roles in Malayalam cinema.',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR44VAoldDDPTiXYXadauEPQIe7iHjIfNfszLZRn4_pOCFT93GOX_xgmCs&s=10'
    },
    {
      name: 'Mammootty',
      profession: 'Actor',
      description: 'One of Malayalam cinema’s most celebrated performers.',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkhg5VtWTE8f6F0YmVNQioktxep331zwgoOnc3uF20m6HrW5EVGGYNXBXh&s=10'
    },
    {
      name: 'Fahadh Faasil',
      profession: 'Actor',
      description: 'Popular for his distinctive character choices and powerful acting.',
      image: 'https://m.media-amazon.com/images/M/MV5BMzhmNDVlMTYtZjU5ZS00OTYxLWJkMzUtNTZiNjk3NWNkOGQ5XkEyXkFqcGc@._V1_.jpg'
    },
    {
      name: 'Dulquer Salmaan',
      profession: 'Actor',
      description: 'A versatile performer known for Malayalam and other Indian-language films.',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2irSf-QRmf-gthLcRLfW7mJR4haooNGOZFJ2IYcASJyGoEGZ4Se0V_nM&s=10'
    },
    {
      name: 'Prithviraj Sukumaran',
      profession: 'Actor & Director',
      description: 'An actor and filmmaker known for his diverse roles and ambitious projects.',
      image: 'https://i.pinimg.com/474x/43/f5/51/43f551dd720cb3cf49fc4adcc9f2da6d.jpg'
    },
    {
      name: 'Tovino Thomas',
      profession: 'Actor',
      description: 'Known for his energetic performances and memorable Malayalam film roles.',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8BJXxdfmy20j5JeHzwxzr6_Agppw5G-gOWCwyCrthnzu15TY2wfeV6LMz&s=10'
    }
  ]

  return (
    <div>

      <Navbar />

      <section className="actors-section">

        <div className="container">

          <div className="actors-heading">
            <span className="section-tag">
              THE STARS OF MOLLYWOOD
            </span>

            <h1>Meet the <span>Actors</span></h1>

            <p>
              Discover the talented performers who bring
              Malayalam cinema stories to life.
            </p>
          </div>

          <div className="actors-grid">

            {actors.map((actor, index) => (

              <div className="actor-card" key={index}>

                <div className="actor-image">
                  <img
                    src={actor.image}
                    alt={actor.name}
                    onError={(e) => {
                      e.target.src = 'https://placehold.co/400x500/350D1B/F5EBDD?text=Actor'
                    }}
                  />
                </div>

                <div className="actor-info">

                  <span>{actor.profession}</span>

                  <h3>{actor.name}</h3>

                  <p>{actor.description}</p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

    </div>
  )
}

export default Actors
