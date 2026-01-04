import React, { useContext } from 'react'
import { ColorContext } from './ColorPalate/ColorContext';

function About() {
    const { color } = useContext(ColorContext);
  
  return (
    <div style={{background:color}}>About</div>
  )
}

export default About