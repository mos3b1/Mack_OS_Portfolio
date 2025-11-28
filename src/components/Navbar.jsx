import React from 'react'
import {navLinks,navIcons} from "#constants/page.js"
import dayjs from 'dayjs'
import useWindowStore from '#store/window'
function Navbar() {
  const {openWindow}=useWindowStore();

  return (
    <nav>
      <div>
        <img src="/images/logo.svg" alt="logo" />
        <p className='font-bold'>Moussaab Portfolio</p>

        <ul>
          {navLinks.map(({id,name,type})=>(
            <li key={id} onClick={()=>openWindow(type)}>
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
