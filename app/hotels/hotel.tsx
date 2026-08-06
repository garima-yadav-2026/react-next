"use client";
import Image from 'next/image';

export default function HotelBlock({id, name, capacity}) {
    const imageLoader = ({src}) => {
        return `./hotels/${src}.jpeg`;
    }
    return (
        <div>
            <h2>{name}</h2>
            <p>Capacity: {capacity}</p>
            <Image src='01' alt='Hotel block' width={400} height={300} loader={imageLoader} />
        </div>
    );
}
