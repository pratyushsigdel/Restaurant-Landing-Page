import { useState } from "react";
import Button from "./Button";
import stars from "../assets/images/stars.png";
import chickenmomo from "../assets/images/chickenmomo.jpg";
import pizza from "../assets/images/pizza.jpeg";
import chickenchilli from "../assets/images/chickenchilli.png";
import salad from "../assets/images/salad.png";
import Card from "./Card";

const FourthPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("");
  const options = ["Breakfast", "Lunch", "Dinner"];

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
  };

  const menu = [
    {
      name: "Chicken Momo",
      star: stars,
      category: options[1],
      source: chickenmomo,
      price: "500",
    },

    {
      name: "Pizza",
      star: stars,
      category: options[0],
      price: "750",
      source: pizza,
    },
    {
      name: "Chicken Chilli",
      star: stars,
      category: options[2],
      price: "1000",
      source: chickenchilli,
    },

    {
      name: "Salad",
      star: stars,
      category: options[0],
      price: "600",
      source: salad,
    },
    {
      name: "Chicken Momo",
      star: stars,
      source: chickenmomo,
      category: options[1],
      price: "500",
    },

    {
      name: "Pizza",
      star: stars,
      price: "750",
      category: options[0],
      source: pizza,
    },
    {
      name: "Chicken Chilli",
      star: stars,
      price: "1000",
      category: options[1],
      source: chickenchilli,
    },

    {
      name: "Salad",
      star: stars,
      price: "600",
      category: options[2],
      source: salad,
    },
  ];

  const filteredMenu =
    selectedCategory.length > 0
      ? menu.filter((item) => item.category === selectedCategory)
      : menu;
  return (
    <div className="flex flex-col gap-4 text-center justify-center items-center w-full pb-2">
      <h1 className="font-medium text-4xl text-[#EA4A57]">Our Menu</h1>
      <p className="font-normal text-sm w-2xl">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi donec
        augue tincidunt hac rutrum dolor tellus diam. Porttitor aliquet
        pellentesque euismod tristique est. Et feugiat eleifend leo ultricies
        egestas magna magna aliquam congue. Commodo dui nam suscipit viverra
        mauris accumsan, sit et, vitae..
      </p>
      <div className="flex gap-4 items-center justify-center py-4">
        {options.map((option, index) => (
          <Button
            key={index}
            content={option}
            onClick={() => handleCategoryClick(option)}
            className="w-[200px] h-[50px] border border-[#EA4A57] font-medium text-2xl hover:bg-[#EA4A57]"
          />
        ))}
      </div>

      <div className="grid grid-cols-4 items-center justify-center gap-9">
        {filteredMenu.map((item, index) => (
          <Card
            key={index}
            name={item.name}
            star={item.star}
            price={item.price}
            source={item.source}
          />
        ))}
      </div>
    </div>
  );
};

export default FourthPage;
