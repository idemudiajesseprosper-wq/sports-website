"use client";
import Link from 'next/link';
import {useState, useEffect} from 'react'




export default function Home() {
const [news, setNews] = useState([])

useEffect(() => {
  const getDataFromDatabase = async () => {
    try {
      const response = await fetch("/api/news",{
        method: "GET",
        headers: {
         "Content-Type": "application/json"
        }
      })

      const data = await response.json()

      console.log(data.allNews,data.message)
      setNews(data.allNews)
    } catch (error) {
      console.log(error)
    }
  }

  const patchDatabase = async (news) => {
    try {
      const response = await fetch("/api/news",{
        method: "PATCH",
        headers: {
          "Content-Type": 'application/json'
        },
        body: JSON.stringify({news})
      })



    } catch (error) {
      console.log(error)
    }
  }
  
  async function getNewsData (){
    try{
      const response = await fetch("https://newsdata.io/api/1/latest?apikey=pub_a1e67279e12443e9ba93dd2bcd1eed3a&q=soccer&language=en&country=gb,us,es,fr,it&category=sports", {
    method: "GET",
  })   
  const data = await response.json()
  setNews(data.results)
  patchDatabase(data.results)
    }catch(error){
      console.log(error)
      getDataFromDatabase()
    }
  }
  getNewsData()
}, [])



  return (
    <div className="">
      <div className="w-full h-screen bg-black bg-[url('/images/hero.jpeg')] bg-cover bg-center relative flex items-center px-10 ">
        <div className="absolute z-10 bg-black/50 inset-0" ></div>
        <div className="z-10 text-white relative max-w-lg space-y-5">
          <h2 className="text-6xl font-bold">The Sports Wire <br /> Your Sports Plug.</h2>
          <p className="text-sm max-w-md text-slate-300">The Sports Wire is your trusted source for breaking sports news and expert analysis.Covering football, bsketball, tennis, and more.</p>
          <button className="px-10 py-2 bg-white text-black font-extrabold cursor-pointer hover:bg hover:scale-110 transition duration-300 ease-in-out">Explore</button>
        </div>
      </div>
      <div className="mt-17 px-10 font-extrabold">
        <h2>Latest News</h2>
        
      </div>
      <div className='grid grid-cols-1 mt-17 px-10 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
          {news.map((latestNews,id) => {

            return(
              <Link href={latestNews.link} key={id} className=''>
                <div className='bg-gray-50 rounded-xl shadow-md hover:shadow-xl hover:scale-105 transition-transform duration-300 overflow-hidden flex flex-col'>
                <img width={500} height={300} src={latestNews.image_url || "/images/hero.jpeg"} className='w-full h-40 object-cover'/>
                <div>
                  <span className='px-3 mt-2 text-xs font-medium text-gray-500 mb-2 uppercase'>{latestNews.category}</span>
                  <h2 className='px-3 py-1 text-base font-semibold text-gray-900 leading-snug line-clamp-2'>{latestNews.title}</h2>
                  <p className='px-3 line-clamp-2 leading-relaxed text-sm'>{latestNews.description}</p>
                </div>
                
                </div>
              </Link>
            )
          })}</div>
    </div>
  );
}
