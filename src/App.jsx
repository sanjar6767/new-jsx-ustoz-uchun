import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
const [cars, setcars] = useState([
  {
    id: 1,
    name: "Bugatti Chiron Super Sport 300+",
    price: 3800000,
    img: "https://hips.hearstapps.com/hmg-prod/images/02-ss300p-3i4-front-1567703461.jpg"
  },
  {
    id: 2,
    name: "Koenigsegg Jesko Absolut",
    price: 3000000,
    img: "https://hips.hearstapps.com/mtg-prod/65c3016f6d350d000880b1cf/koenigsegg-jesko-absolut-hypercar-3.jpg?w=768&width=768&q=75&format=webp"
  },
  {
    id: 4,
    name: "Lamborghini Aventador SVJ",
    price: 517000,
    img: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 5,
    name: "Ferrari SF90 Stradale",
    price: 625000,
    img: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 6,
    name: "Porsche 911 GT3 RS",
    price: 220000,
    img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 7,
    name: "McLaren p1",
    price: 2500000,
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/McLaren_P1.jpg/1280px-McLaren_P1.jpg"
  },
  {
    id: 8,
    name: "Aston Martin Valkyrie",
    price: 3000000,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAy1hLX1x7UX8sBWtPMchQKlwiKCbdaJ8AKA&s"
  },
  {
    id: 9,
    name: "Rimac Nevera",
    price: 2200000,
    img: "https://cdn.motor1.com/images/mgl/NGeYy2/s1/rimac-nevera-r.webp"
  },
  {
    id: 10,
    name: "Mercedes-AMG One",
    price: 2900000,
    img: "https://www.topgear.com/sites/default/files/2025/10/DSC03986.jpg"
  },
  {
    id: 11,
    name: "BMW E60 M5",
    price: 70000,
    img: "https://www.topgear.com/sites/default/files/images/news-article/2025/08/56e0bf1a1a21547b218387cad52ebb8e/TopGear%20-%20V10s-009.jpg"
  }
]);
const [carname,setcarname] = useState("")
const [carprice,setcarprice] = useState("")
const [carimg,setcarimg] = useState("")


  return (
    <>
      <div>
        <div className='max-w-[900px] m-auto'>
          <input className='w-[200px] h-[33px] ml-[33px] bg-slate-800 border border-slate-700 text-white px-4 py-2 rounded-lg outline-none ' onChange={(e) => setcarname(e.target.value)} value={carname} placeholder='add name car' type="text" />
        <input className='w-[200px] h-[33px] rounded-[6px] ml-[33px] bg-slate-800 border border-slate-700 text-white px-4 py-2 rounded-lg outline-none ' onChange={(e) => setcarprice(e.target.value)} value={carprice} placeholder='add price car' type="text" />
        <input className='w-[200px] h-[33px] rounded-[6px] ml-[33px] bg-slate-800 border border-slate-700 text-white px-4 py-2 rounded-lg outline-none ' type="text" onChange={(e) => setcarimg(e.target.value)} value={carimg} placeholder='entar url' />
        <button className='w-[100px] h-[33px] pb-[30px] rounded-[6px] ml-[33px] bg-emerald-500 text-white font-bold px-6 py-2 rounded-lg' onClick={()=>{
        const createcar = {
          id:cars.length +1,
          name:carname,
          price:carprice,
          img:carimg
        }
        setcars([...cars,createcar])
        }}>add</button>
        </div>


        <div className='flex flex-wrap gap-[50px] mt-[100px]'>
          {cars.map((obj)=>{
            return(
              <div key={obj.id}  className='w-[266px] h-[260px] bg-slate-900 border rounded-2xl overflow-hidden'>
                <img src={obj.img} alt="" />
                <h1 className='text-white font-bold 
             drop-shadow-[0_0_20px_#ff6600]'>{obj.name}</h1>
                <p className='text-[#fbbf24]'>{obj.price}$</p>
                <button className='bg-red-600 text-white font-bold w-[100px] h-[32px] rounded-xl' onClick={()=>{
                  setcars(cars.filter((car)=>{
                   return car.id !== obj.id 
                  }))
                }}>delete</button>
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}

export default App
