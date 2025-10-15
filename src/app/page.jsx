"use client";
import Link from 'next/link';
import {useState, useEffect} from 'react'
import YoutubeCard from '@/components/YouTubeEmbed';
import Quiz from '@/components/Quiz';
import Poll from '@/components/Poll';
import Contact from '@/components/contact';
import BackToTop from '@/components/BackToTop';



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


const videos = [
    {
      videoId: "hrO37SOX05k", // YouTube video ID
      category: "SPORTS",
      title: "The Best Gosls of the Premier League Season So Far!!",
      description: "Watch the best football goals of the season."
    },
    {
      videoId: "KMTamXQK2i8",
      category: "FOOTBALL",
      title: "Review the Previous Premier League Gameweek 7 All Goals!!, Before Gameweek 8",
      description: "Premier League Gameweek 7 Round Up."
    },
    {
      videoId: "Uvd67MIYBaM",
      category: "BASKETBALL",
      title: "Luka Dončić Makes His Preseason Debut!!",
      description: "Elite hoops from Doncic."
    },
    {
      videoId: "rZ1e9G-SHOA", // YouTube video ID
      category: "BASKETBAL",
      title: "NBA's Top 10 Plays Of The Night | October 14, 2025",
      description: "10 of the best plays from last night hoops!!."
    },
    {
      videoId: "bXQtwB9zeS8",
      category: "FOOTBALL",
      title: "Extended Highlights: Liverpool 2-2 Manchester United",
      description: "Revisit their last meeting before sunday's clash."
    },
    {
      videoId: "rnSVLKbQihs",
      category: "FOOTBALL",
      title: "Nigeria vs Benin (4-0) | 2026 World Cup African Qualifiers",
      description: "Super eagles clinch playoffs spot with crucial win."
    }
  ];



  return (
    <div className="">
      <div className="h-screen bg-black bg-[url('/images/hero.jpeg')] bg-cover bg-center relative flex items-center px-6 sm:px-6 md:px-10 ">
        <div className="absolute z-10 bg-black/50 inset-0" ></div>
        <div className="z-10 text-white relative max-w-lg space-y-5">
          <h2 className="text-6xl font-bold">The Sports Wire <br /> Your Sports Plug.</h2>
          <p className="text-sm max-w-md text-slate-300">The Sports Wire is your trusted source for breaking sports news and expert analysis.Covering football, bsketball, tennis, and more.</p>
          <a href="#news">
            <button className="px-6 sm:px-6 md:px-10 py-2 bg-white text-black font-extrabold cursor-pointer hover:bg hover:scale-110 transition duration-300 ease-in-out">Explore</button>
          </a>
        </div>
      </div>
      <div id='news' className="mt-17 px-6 sm:px-6 md:px-10 font-extrabold">
        <h2>Latest News</h2>
        
      </div>
      <div className='grid grid-cols-1 mt-17 px-6 sm:px-6 md:px-10 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
          {news.map((latestNews,id) => {

            return(
              <Link href={latestNews.link} key={id} target="_blank">
                <div className='bg-gray-50 rounded-xl shadow-md hover:shadow-xl hover:scale-105 transition-transform duration-300 overflow-hidden flex flex-col'>
                <img width={500} height={300} src={latestNews.image_url || "/images/hero.jpeg"} className='w-full h-40 object-cover'/>
                <div>
                  <span className='px-3 text-xs font-medium text-gray-500 mb-2 uppercase'>{latestNews.category}</span>
                  <h2 className='px-3 py-1 text-base font-semibold text-gray-900 leading-snug line-clamp-2'>{latestNews.title}</h2>
                  <p className='px-3 line-clamp-2 leading-relaxed text-sm'>{latestNews.description}</p>
                </div>
                </div>
              </Link>
            )
          })}</div>
          <div id='highlights' className="mt-17 px-6 sm:px-6 md:px-10 font-extrabold">
            <h2>Highlights</h2>
          </div>

          <div className="mt-17 px-11 sm:px-6 md:px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 cursor-pointer">
            {videos.map((video, index) => (
            <YoutubeCard
            key={index}
            videoId={video.videoId}
            category={video.category}
            title={video.title}
            description={video.description}
           />
          ))}
          </div>

          <div id='Fans Forum' className="mt-17 px-6 sm:px-6 md:px-10 font-extrabold">
            <h2>Fans Forum</h2>
          </div>

          <div className="mt-15
      flex flex-col md:flex-row 
      justify-center items-center md:items-start 
      gap-8 md:gap-12 
      w-full max-w-6xl mx-auto
    ">
              <div className="flex-1 w-full max-w-xl">
                <Quiz />
             </div>
                  <div className="w-full max-w-sm">
                    <Poll />
                  </div>
              </div>

          <div id='contact us' className="mt-17 px-6 sm:px-6 md:px-10 font-extrabold">
            <h2>Contact Us</h2>
          </div>

          <div className='mt-17'>
            <Contact/>
          </div>

          <div>
            <BackToTop/>
          </div>

          <div className='bg-black h-30'>
            <div className="bg-black text-white py-8 px-4">
  {/* Footer Title */}
  <h3 className="text-center text-2xl font-medium mb-6">The Sports Wire</h3>

  {/* Links Section */}
  <div className="flex flex-wrap justify-center items-center gap-3 text-sm text-gray-300 mb-4">
    <a href="#" className="hover:text-white transition">Terms of Use</a>
    <span className="hidden sm:inline-block border-l border-gray-600 h-4"></span>

    <a href="#" className="hover:text-white transition">Cookies</a>
    <span className="hidden sm:inline-block border-l border-gray-600 h-4"></span>

    <a href="#" className="hover:text-white transition">About Sports Wire</a>
    <span className="hidden sm:inline-block border-l border-gray-600 h-4"></span>

    <a href="#" className="hover:text-white transition">Contact Us</a>
    <span className="hidden sm:inline-block border-l border-gray-600 h-4"></span>

    <a href="#" className="hover:text-white transition">Advertise With Us</a>
  </div>

  {/* Copyright */}
  <p className="text-center text-xs text-gray-500 leading-relaxed">
    © {new Date().getFullYear()} The Sports Wire. The Sports Wire is not responsible for external content.
  </p>
</div>

          </div>
    </div>
  );
}
