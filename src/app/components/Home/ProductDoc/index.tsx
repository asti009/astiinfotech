"use client";
import Link from "next/link";
import { Icon } from "@iconify/react";
import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import Image from "next/image";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import SingleDoc from "./SingleDoc";

const ProductDoc = () => {
  const [DocText, setDocText] = useState<any[]>([])
  const [Portfolio, setPortfolio] = useState<any[]>([])
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('/api/data')
        if (!res.ok) throw new Error('Failed to fetch')

        const data = await res.json()
        setDocText(data.DocText || [])
        setPortfolio(data.Portfolio || [])
      } catch (error) {
        console.error('Error fetching services:', error)
      }
    }

    fetchData()
  }, [])
  const settings = {
    autoplay: true,
    dots: false,
    arrows: false,
    infinite: true,
    speed: 100,
    slidesToShow: 2,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };
  return (
    <section className="bg-black relative   bg-center bg-no-repeat bg-contain">
      <div className="container mx-auto lg:max-w-xl md:max-w-screen-md px-4">
        <div className="">
          <p className="text-lg text-primary sm:text-start text-center">Product Docs</p>
          <div className="flex sm:flex-row flex-col sm:gap-0 gap-6 justify-between items-center mt-1.875">
            <h3 className="text-white md:text-6xl sm:text-40 text-3xl font-semibold">
              Beautiful Docs
              <br />
              for your APIs.
            </h3>
            <Link
              href="/portfolio"
              className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-sm select-none transition-all duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 border border-black bg-black text-white hover:bg-white hover:text-black font-medium h-10 pl-4 pr-1.5 text-sm"
            >
              Open Portfolio
              <span className="bg-white group-hover:bg-black rounded-sm p-1.5 flex items-center justify-center transition-colors duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#df0a0a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </span>
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-12 pt-17 gap-x-6 gap-y-8 lg:pb-20 pb-10">
          {DocText.map((item, index) => (
            <SingleDoc key={index} icon={item.icon} title={item.title} text={item.text} />
          ))}
        </div>
        <Slider {...settings}>
          {Portfolio.map((item, index) => (
            <div key={index} className="px-3">
              <Image
                src={item.image}
                alt="portfolio"
                width={600}
                height={400}
                className="w-full h-full overflow-hidden"
              />
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default ProductDoc;
