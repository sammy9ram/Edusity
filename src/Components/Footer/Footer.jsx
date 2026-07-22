import React from 'react'
import './Footer.css'
import { motion } from 'motion/react'


const Footer = () => {
  return (
    <motion.div 
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    className='footer'>
        <p>© 2026 Edusity. All rights reserved.</p>
        <ul>
            <li>Terms of Services</li>
            <li>Privacy Policy</li>
        </ul>
    </motion.div>
  )
}

export default Footer