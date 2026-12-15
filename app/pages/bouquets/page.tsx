import React from 'react'
import { Flowers } from '@/types/flower'
import { flowers } from '@/lib/flowers'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import Image from 'next/image'
import FlowersCard from '@/components/FlowersCard'

const page = () => {
  return (
    <>
       
   
    {
        flowers.map((flower, index) => (

           <FlowersCard  key={index}  name={flower.name} color={flower.color} price={flower.price} img={flower.img}/>
        ))
    }
    </>
  )
}

export default page