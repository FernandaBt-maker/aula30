import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Car from './components/Car.jsx'
import Modelo from './components/Modelo.jsx'
import FavoriteColor from './components/FavoriteColor.jsx'

function App() {
  let brand = ["Ford", "Toyota"];
  let model = ["Mustang", "SW4"];
  let color = ["red", "black" ];
  let year = [1998, 2026];

  return (
  
  <div>
    <Car brand={brand} model={model} color={color} year={year}/> 
    <Modelo model="Ford" color="red"/>
    <FavoriteColor/>
    
  </div>
   
  )
}



export default App

