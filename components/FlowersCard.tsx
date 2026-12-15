import React from 'react'
import Image from "next/image"
import { Flowers } from '@/types/flower';
import { flowers } from '@/lib/flowers';
import { Card, CardContent, CardHeader } from './ui/card';

interface FlowersCardProps {
    name: string;
    color: string;
    price: number;
    img: string;
}

const FlowersCard = ({ name, color, price, img }: FlowersCardProps) => {
    return (
        <main>
            <div className='grid grid-cols-3 gap-4'>
                <Card className='bg-pink-200'>
                    <Image
                        src={img}
                        alt="Picture of flowers"
                        width={100}
                        height={100}
                        className='w-50 h-50'
                    />
                    <CardHeader>{name}</CardHeader>
                    <CardContent>
                        <p>{color}</p>
                        <p>{price}</p>
                    </CardContent>
                </Card>
            </div>
        </main>
    )
}

export default FlowersCard