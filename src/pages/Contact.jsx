import React from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header/Header'
import "./Contact.css"

function contact() {
    let product = [
        {
        title: "alma",
        price: 80,
        id: 1,
        },
        {
        title: "banan",
        price: 170,
        id: 2,
        },
    ]
  return (
    <div>
      Contact
      {
        product.map((item) => (
            <div key={item.id} className='product'>
                <h4>{item.title}</h4>
                <p>{item.price}</p>
            </div>
        ))
      }
    </div>
  )
}

export default contact
