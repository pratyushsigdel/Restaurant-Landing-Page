import React from "react";

const Card = ({ index, source, name, price, star,}) => {
  return (
    <>
    <div
      key={index}
      className="flex border border-[#CCCCCC] rounded-tl-[10px] rounded-tr-[10px] flex-col gap-4 items-center text-center"
      >
      <div>
        <img
          src={source}
          className="w-[295px] h-[287px] rounded-tl-[10px] rounded-tr-[10px]"
          alt={name}
          />
      </div>
      <h1 className="font-normal text-2xl">{name}</h1>
      {star && <img src={star} className="w-[80px] h-[13.51px]" alt={name} />}
      <p className="font-medium text-2xl text-[#EA4A57]">{price}</p>
    </div>
    </>
  );
};

export default Card;
