import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';  // Import the useNavigate hook
import { ColorContext } from './ColorPalate/ColorContext';

function Home() {
  const { color } = useContext(ColorContext);
  const navigate = useNavigate();  // navigate function to redirect

  const handleCategoryClick = (category) => {
    // navigate to category page (you will create these pages)
    navigate(`/category/${category}`);
  };

  return (
    <div className='max-w-screen-xl p-8' style={{ background: color }}>
      <h3 className="text-3xl font-semibold mb-8">Welcome to the Shop</h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        <div className="card cursor-pointer" onClick={() => handleCategoryClick('jewelery')}>
          <div className=" bg-yellow-200 p-6 rounded-xl text-center shadow-lg">
            <img src="https://m.media-amazon.com/images/I/71YUNbCsNWL.jpg" alt="Jewelry" className="w-[200px] h-[200px] mx-auto mb-4"/>
            <h4 className="text-xl font-bold">Jewelry</h4>
          </div>
        </div>

        <div className="card cursor-pointer" onClick={() => handleCategoryClick('men')}>
          <div className=" bg-blue-400 p-6 rounded-xl text-center shadow-lg">
            <img src="https://media.istockphoto.com/id/665032164/photo/flat-lay-of-modern-mens-clothing-on-a-wooden-background.jpg?s=612x612&w=0&k=20&c=CVqFStPc5EDNHIqnpYKPm-DaImQVf2VDjl54oPBavK4=" alt="Men's Clothing" className="w-[200px] h-[200px] mx-auto mb-4"/>
            <h4 className="text-xl font-bold">Men's</h4>
          </div>
        </div>

        <div className="card cursor-pointer" onClick={() => handleCategoryClick('women')}>
          <div className="bg-pink-200 p-6 rounded-xl text-center shadow-lg">
            <img src="https://img.freepik.com/free-photo/spring-wardrobe-switch-still-life_23-2150176694.jpg" alt="Women's Clothing" className="w-[200px] h-[200px] mx-auto mb-4"/>
            <h4 className="text-xl font-bold">Women's</h4>
          </div>
        </div>

        <div className="bg-green-200 card cursor-pointer" onClick={() => handleCategoryClick('electronics')}>
          <div className=" p-6 rounded-xl text-center shadow-lg">
            <img src="https://3.imimg.com/data3/TB/KQ/MY-238885/videocon-ha.jpg" alt="Electronics" className="w-[200px] h-[200px] mx-auto mb-4"/>
            <h4 className="text-xl font-bold">Electronics</h4>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
