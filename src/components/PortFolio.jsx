import React, {useRef, useState} from "react";
import java from "../../public/java.png";
import python from "../../public/python.webp";
import mongoDB from "../../public/mongodb.jpg";
import express from "../../public/express.png";
import reactjs from "../../public/reactjs.png";
import nodejs from "../../public/node.png";

// import Dailog from "./dailog";
function PortFolio() {
 const [value,setvalue]=useState(true);
 const [value1,setvalue1]=useState(true);

const change= (e)=>{
  console.log("hello")
  if(value){
 e.target.textContent="soon";
 setvalue(!value);
  }
  else{
    e.target.textContent="video"
     setvalue(!value);
  }
  
 
}
const change1= (e)=>{
  console.log("hello")
  if(value1){
 e.target.textContent="soon";
 setvalue1(!value1);
  }
  else{
    e.target.textContent="source code"
     setvalue1(!value1);
  }
  
 
}

  const cardItem = [
    {
      id: 1,
      logo: mongoDB,
      name: "MongoDB",
      content:" MongoDb is Used for storing the data of users and conversation of users.",
    },
    {
      id: 2,
      logo: express,
      name: "Express",
       content:" Express is used for creating a fast and simple node.js server.",
    },
    {
      id: 3,
      logo: reactjs,
      name: "ReactJS",
       content:"  React.js is used for creating a frontend of project.",
    },
    {
      id: 4,
      logo: nodejs,
      name: "NodeJS",
       content:"  Node.js is runtime environment for javaScript.",
    },
  
  ];
  return (
    <div
      name="Portfolio"
      className="max-w-screen-2xl container mx-auto px-4 md:px-20 mt-10"
    >
      <div>
        <h1 className="  underline text-3xl font-bold mb-5">Projects</h1>
        <span className=" font-semibold">I have developed three projects 1.chat applicaton , 2.bookstore and 3.personal portfolio using these technologies</span>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 my-5">
          {cardItem.map(({ id, logo, name, content }) => (
            <div
              className="md:w-[300px] md:h-[300px] border-[2px] rounded-lg shadow-lg p-1 cursor-pointer hover:scale-110 duration-300"
              key={id}
            >
              <img
                src={logo}
                className="w-[120px] h-[120px] p-1 rounded-full border-[2px]"
                alt=""
              />
              <div>
                <div className="px-2 font-bold text-xl mb-2">{name}</div>
                <p className="px-2 text-gray-700">
                  {/* Lorem ipsum, dolor sit amet consectetur adipisicing elit. */}
                  {content}
                </p>
              </div>
              <div className=" px-6 py-4 space-x-3 justify-around">
                <button onClick={change} className="bg-blue-500 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded">
                  Video
                </button>
                <button onClick={change1} className="bg-green-500 hover:bg-green-700 text-white font-bold px-4 py-2 rounded">
                  Source code
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PortFolio;
