import React from 'react'
import {navLinks,navIcons} from "#constants/page.js"
import dayjs from 'dayjs'
function Navbar() {
  return (
    <nav>
      <div>
        <img src="/images/logo.svg" alt="logo" />
        <p className='font-bold'>Moussaab Portfolio</p>

        <ul>
          {navLinks.map(({id,name})=>(
            <li key={id}>
              <p>{name}</p>
            </li>
          ))}
          
        </ul>
      </div>

      <ul>
        {navIcons.map(({id,img})=>(
          <li key={id}>
           <img src={img} alt={`icon-${id}`}></img>
          </li>
        ))}
      </ul>

      <time>{dayjs().format("ddd MMM D h:mm A")}</time>
      
    </nav>
  )
}

export default Navbar
