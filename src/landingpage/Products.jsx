import React from 'react'
import Banner from './Banner'
import Men from './Men'
import Women from './Women'
import Kids from './Kids'
import { Link } from 'react-router-dom'
function Products() {
  return (
    <div><Link to="">
        <Banner/>
        <Men/>
        <Women/>
        <Kids/>
        </Link>
    </div>
  )
}

export default Products