import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import logo from "../assets/svg/logo.svg";
import curve from "../assets/svg/curve.svg";
import facebook from "../assets/svg/facebook.svg";
import instagram from "../assets/svg/instagram.svg";
import twitter from "../assets/svg/twitter.svg";
import Rectangle from "../assets/svg/Rectangle.svg";
import Button from "./Button";
import food1 from "../assets/svg/food1.svg";
import food2 from "../assets/images/food2.jpg";
import food3 from "../assets/images/food3.jpg";
import left from "../assets/svg/left.svg";
import right from "../assets/svg/right.svg";
import FooterDetails from "./FooterDetails";

function Home() {
  const navItems = ["HOME", "ABOUT US", "MENU", "DEALS", "GALLERY", "CONTACT"];

  const socialMedias = [
    {
      name: "Facebook",
      source: facebook,
      url: "https://www.facebook.com",
    },

    {
      name: "Twitter",
      source: twitter,
      url: "https://www.twitter.com",
    },

    {
      name: "Instagram",
      source: instagram,
      url: "https://www.instagram.com",
    },
  ];
  return (
    <>
      <div className="flex flex-col container">
        <header className="flex justify-around items-center ">
          <div className="pl-[7%]">
            <img src={logo} className="relative top-4" alt="logo" />
          </div>
          <ul className="flex gap-10 pl-[10%]">
            {navItems.map((item, index) => (
              <li
                key={index}
                className="text-white font-bold text-s cursor-pointer"
              >
                {item}
              </li>
            ))}
          </ul>
          <div>
            <img src={Rectangle} alt="Splitter" />
          </div>

          <div className="flex gap-5 ">
            {socialMedias.map((media, index) => (
              <img key={index} src={media.source} alt={media.name} />
            ))}
          </div>

          <div className="">
            <img
              src={curve}
              className="right-0 top-0 absolute -z-100 h-screen w-[80%] object-cover "
              alt="curve-img"
            />
          </div>
        </header>
        <main className="flex flex-row w-10/12 mt-[8%] pl-[10%] gap-18 ">
          <div className="flex flex-col gap-5 ">
            <h1 className="text-7xl font-bold text-[#EA4A57]"> Delicious</h1>
            <h2 className="text-6xl font-semibold text-black">
              Satisfy Your Hunger
            </h2>
            <p className="font-[400] ">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quam et
              lacus vitae egestas laoreet. Ipsum amet, etiam id volutpat iaculis
              sagittis, volutpat et ullamcorper. Maecenas ut dui proin sapien
              quis amet lobortis. Diam commodo pulvinar elit quisque fringilla
              tincidunt sit. Vitae diam
            </p>
            <Button
              className="w-[173px] h-[46px] rounded-[50px] bg-[#EA4A57] text-white text-[16px] font-semibold cursor-pointer"
              content="View Menu"
            />
          </div>
          <div className="relative flex flex-col justify-center w-[1300px]">
            <Swiper
              modules={[Navigation]}
              navigation={{
                prevEl: ".custom-prev",
                nextEl: ".custom-next",
              }}
              loop={true}
              className="w-full"
            >
              <SwiperSlide className="hidden [&.swiper-slide-active]:block">
                <img
                  src={food1}
                  className="w-[500px] h-[500px] object-contain mx-auto relative bottom-26"
                  alt="food1"
                />
              </SwiperSlide>

              <SwiperSlide className="hidden [&.swiper-slide-active]:block">
                <img
                  src={food2}
                  className="w-[500px] h-[500px] object-contain mx-auto relative bottom-26"
                  alt="food1"
                />
              </SwiperSlide>

              <SwiperSlide className="hidden [&.swiper-slide-active]:block">
                <img
                  src={food3}
                  className="w-[500px] h-[500px] object-contain mx-auto relative bottom-26"
                  alt="food1"
                />
              </SwiperSlide>
            </Swiper>

            <div className="absolute bottom-25 left-[25%] z-20 ">
              <img
                src={left}
                alt="Left Arrow"
                className="w-12 h-12 cursor-pointer custom-prev"
              />
            </div>

            <div className="absolute bottom-25 right-[40%] z-20 ">
              <img
                src={right}
                alt="Right Arrow"
                className="w-12 h-12 cursor-pointer custom-next"
              />
            </div>
          </div>
        </main>
      </div>
      <div className="px-[10%] py-[5%]">
        <FooterDetails />
      </div>
    </>
  );
}

export default Home;
