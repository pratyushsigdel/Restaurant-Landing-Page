import React from "react";
import Button from "./Button";
import Interior from "../assets/images/Interior.png";
import Interior1 from "../assets/images/Interior1.png"

function SecondPage() {
  return (
    <div className="grid grid-cols-2 gap-15 items-stretch pb-20">
      <div className="flex flex-col flex-wrap gap-5 pl-[20%]">
        <h2 className="font-normal text-2xl">Welcome To Our Restaurant</h2>
        <h1 className="text-[#EA4A57] font-medium text-4xl">
          We Provide Good Quality In Food
        </h1>
        <p className="text-sm font-[400]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ornare ipsum
          sapien sem sed amet. Consectetur mauris tristique et magna a tortor.
          Ac elit, nascetur tempor tortor, ut. Sit tincidunt eget fermentum dui
          viverra dignissim sit amet. Eget tellus vel fermentum nec netus
          aliquam viverra ultricies ut. Amet quam adipiscing consectetur
          tristique tempor arcu proin est. A ut sem cursus amet ullamcorper
          vitae ultricies. Arcu tincidunt etiam massa ante quam sed felis vitae
          amet. A ullamcorper sed massa facilisis elit. A, ultrices nec a
          quisque bibendum. Nam pharetra, tristique bibendum sed enim, vitae non
          integer. Tempus, mollis nunc, interdum auctor massa justo. Eu lorem
          iaculis en
        </p>
        <Button
          className="w-[164px] h-[40px] rounded-[50px] bg-[#EA4A57] text-white text-[16px] font-semibold cursor-pointer"
          content="Learn More"
        />
        <div>
          <img src={Interior} alt="FirstInteriorImage" />
        </div>
      </div>
      <div className="flex pl-[7%]">
        <img
          src={Interior1}
          className="object-cover w-[525px] h-[667px]"
          alt="SecondInteriorImage"
        />
      </div>
    </div>
  );
}

export default SecondPage;
