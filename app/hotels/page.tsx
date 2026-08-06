import HotelBlock from "./hotel";

async function getData() {
    const res = await fetch("https://snowtooth-hotel-api.fly.dev");   
    return res.json();
}


export default async function Page() {
    const data = await getData();
    return (
        <main>
            <div>Welcome to Hotels!!</div>
            <div>{data.map(hotel => 
                <HotelBlock key={hotel.id} id={hotel.id} name={hotel.name} capacity={hotel.capacity} />
            )}</div>
        </main>
    )
}