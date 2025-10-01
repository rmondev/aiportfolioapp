import React, {useState, useEffect} from 'react'
import {motion} from 'framer-motion'
import AIFinanceLogo from '@/assets/AIFinanceLogo.png'
import Image from 'next/image'

const PageLoadAnimation = () => {
      
  return (
    <motion.div
        className="
            relative 
            w-[150px] h-[150px]
        "

        animate={{ scale: [1, 3.0, 1] }}
        transition={{
            duration: 0.8,          
            repeat: Infinity,
            ease: "easeInOut",

        }}
        >
        <Image src={AIFinanceLogo} alt={'AIFinance Logo'} className='object-contain'/>
    </motion.div>
  )
}

export default PageLoadAnimation
