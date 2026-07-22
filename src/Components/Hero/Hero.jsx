import React from 'react'
import './Hero.css'
import dark_arrow from '../../assets/dark-arrow.png'
import { motion } from "motion/react"

const Hero = () => {
  return (
    <motion.div 
    initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        viewport ={{ once: true }} 
    className='hero container'>
       <div className='hero-text'>
        <motion.h1
        initial={{ y: 40, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        viewport ={{ once: true }}>
        We Ensure Better Education For A Better World</motion.h1>
        <motion.p
        initial={{ y: 30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
        viewport ={{ once: true }}
        >Our cutting-edge curriculum is designed to empower students with the knowledge, skills, and experiences needed to excel in the dynamic field of education</motion.p>
        <button className='btn'>Explore more <img src={dark_arrow} alt="arrow" /></button>
       </div>
    </motion.div>
  )
}

export default Hero