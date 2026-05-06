import React, { useContext, useState } from 'react'
import { useParams } from 'react-router-dom'
import { AppContext } from '../contexts/AppContext'




const Doctor = () => {

const {speciality}=useParams()

const{doctors}=useContext(AppContext)

  
  return (
    <div>
<p>
  Browse through the doctors specialist.
</p>
  

    </div>
  )
}

export default Doctor