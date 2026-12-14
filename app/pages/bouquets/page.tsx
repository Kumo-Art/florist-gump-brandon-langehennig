import React from 'react'
import { Flowers } from '@/types/flower'
import { flowers } from '@/lib/flowers'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import Image from 'next/image'

const page = () => {
  return (
    <main>
        <div className='grid grid-cols-3 gap-4'>
         {
            flowers.map((flower,index) => (
                <Card key={index}>
                    <Image
                        src={flower.img}
                        alt="Picture of flowers"
                        width={100}
                        height={100}
                        className='w-50 h-50'
                    />
                    <CardHeader>{flower.name}</CardHeader>
                    <CardContent>
                        <p>{flower.color}</p>
                        <p>{flower.price}</p>
                    </CardContent>
                </Card>
            ))
         }
        </div>
    </main>
  )
}

export default page