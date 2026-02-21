import React from "react";
import knife from "../assets/svg/knife.svg";
import cooked from "../assets/svg/cooked.svg";
import thumb from "../assets/svg/thumb.svg";

function FooterDetails() {
  const footerItems = [
    {
      title: "Best Service",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Felis orci etiam odio nibh risus, nisl pharetra.",
      icon: knife,
    },
    {
      title: "Quality Food",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Felis orci etiam odio nibh risus, nisl pharetra.",
      icon: thumb,
    },

    {
      title: "Perfect Cooked",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Felis orci etiam odio nibh risus, nisl pharetra.",
      icon: cooked,
    },
  ];
  return (
    <div className="w-full bg-[#EA4A57] flex justify-around items-center py-4 flex-wrap">
      {footerItems.map((item, index) => (
        <div
          key={index}
          className="flex flex-col text-white gap-2 items-center max-w-[300px] text-center"
        >
          <div className="flex border-white rounded-full w-[80px] h-[80px] items-center justify-center border-2">
            <img
              src={item.icon}
              className="w-[50px] h-[50px]"
              alt={item.title}
            />
          </div>
          <h2 className="text-2xl font-medium">{item.title}</h2>
          <p className="text-sm">{item.description}</p>
        </div>
      ))}
    </div>
  );
}

export default FooterDetails;
