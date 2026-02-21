import React from "react";
import chickenchilli from "../assets/images/chickenchilli.png";
import chickenmomo from "../assets/images/chickenmomo.jpg";
import pizza from "../assets/images/pizza.jpeg";
import salad from "../assets/images/salad.png";
import Card from "./Card";

function ThirdPage() {
  const menu = [
    {
      name: "Chicken Momo",
      price: "500",
      source: chickenmomo,
    },
    {
      name: "Pizza",
      price: "750",
      source: pizza,
    },
    {
      name: "Chicken Chilli",
      price: "1000",
      source: chickenchilli,
    },

    {
      name: "Salad",
      price: "600",
      source: salad,
    },
  ];
  return (
    <div className="flex flex-col gap-4 text-center justify-center items-center pb-18 w-full ">
      <h1 className="font-medium text-4xl text-[#EA4A57]">Our Specials</h1>
      <p className="font-normal text-sm w-2xl">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi donec
        augue tincidunt hac rutrum dolor tellus diam. Porttitor aliquet
        pellentesque euismod tristique est. Et feugiat eleifend leo ultricies
        egestas magna magna aliquam congue. Commodo dui nam suscipit viverra
        mauris accumsan, sit et, vitae..
      </p>
      <div className="flex gap-4 pb-4">
        {menu.map((item, index) => (
          <Card
            index={index}
            source={item.source}
            name={item.name}
            price={item.price}
          />
        ))}
      </div>
    </div>
  );
}

export default ThirdPage;
