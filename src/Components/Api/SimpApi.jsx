// import React, { useEffect, useState } from 'react'
// import "./DataAxios.css"

// function SimpApi() {

//     const [datafetch,setData]=useState(null);
//     const [error,setError]=useState(null);
//     useEffect(()=>{
//         const url ="https://fakestoreapi.com/products";

//         fetch(url).then((resp)=>{
//             if(!resp.ok){
//                 throw new Error("failed to fetch data");  
//             }
//             return resp.json()
//         }).then((data)=>{
//             console.log(data);
            
//            setData(data);
     
//         }).catch((error)=>{
//             setError(error);
//         })
//     },[])

//     if(error) return <p>Error:{error.message}</p>

//   return (
//     <div className='product-card'>
//         {
//         datafetch && datafetch.map((product)=>(
//             <div style={{width:"300px"}}>
//                 <p>{product.title}</p>
//                 <p>{product.description}</p>
//                 <img style={{width:"100px"}} src={product.image}/>
//                 <button type='button'>Buy</button>
//             </div>
//         ))
//         }
//     </div>
//   )
// }

// export default SimpApi


// import React, { useEffect, useState } from 'react';
// // import './DataAxios.css';

// function SimpApi() {
//     const [datafetch, setData] = useState(null);
//     const [error, setError] = useState(null);
//     const [currentPage, setCurrentPage] = useState(1); // current page
//     const [productsPerPage] = useState(5); // number of products per page

//     useEffect(() => {
//         const url = 'https://fakestoreapi.com/products';

//         fetch(url)
//             .then((resp) => {
//                 if (!resp.ok) {
//                     throw new Error('Failed to fetch data');
//                 }
//                 return resp.json();
//             })
//             .then((data) => {
//                 setData(data);
//             })
//             .catch((error) => {
//                 setError(error);
//             });
//     }, []);

//     // index of the first and last product based on the current page
//     const indexOfLastProduct = currentPage * productsPerPage;
//     const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
//     const currentProducts = datafetch?.slice(indexOfFirstProduct, indexOfLastProduct);

//     if (error) return <p>Error: {error.message}</p>;

//     // Handle page change
//     const handlePageChange = (pageNumber) => {
//         setCurrentPage(pageNumber);
//     };

//     return (
//         <div>
//             <div className='product-card'>
//                 {currentProducts &&
//                     currentProducts.map((product) => (
//                         <div key={product.id} style={{ width: '300px' }}>
//                             <p>{product.title}</p>
//                             <p>{product.description}</p>
//                             <img style={{ width: '100px' }} src={product.image} alt={product.title} />
//                             <button type='button'>Buy</button>
//                         </div>
//                     ))}
//             </div>

//             {/* page buttons */}
//             <div className='pagination'>
//                 {datafetch && (
//                     <div>
//                         <button
//                             onClick={() => handlePageChange(1)}
//                             disabled={currentPage === 1}
//                             style={{ margin: '0 5px' }}
//                         >
//                             1
//                         </button>
//                         <button
//                             onClick={() => handlePageChange(2)}
//                             disabled={currentPage === 2}
//                             style={{ margin: '0 5px' }}
//                         >
//                             2
//                         </button>
//                         <button
//                             onClick={() => handlePageChange(3)}
//                             disabled={currentPage === 3}
//                             style={{ margin: '0 5px' }}
//                         >
//                             3
//                         </button>
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
// }

// export default SimpApi;


import axios from 'axios'
import React, { useEffect, useState } from 'react'
 
function SimpApi() {
    const [getData,setData] =useState([])
    const [error,setError] =useState(null)
   
    // const [selectedId, setSelectedId] = useState(null);
    // const toggleDescription = (id) => {
    // setSelectedId((prevId) => (prevId === id ? null : id));
    // };
 
    // const dataFetch=async()=>{
    //     try {
    //         const response=await fetch("https://fakestoreapi.com/products");
    //         if(!response.ok) {
    //         throw new Error("Fail to fetch data");
       
    // }
    // let data=await response.json()
    //     setData(data);
    //     console.log(data)
           
    //     } catch (error) {
    //         setError(error.message)
    //     }
    // }
 
    // useEffect(() => {
     
    // dataFetch()
     
    // }, [])


   useEffect(() => {
    axios.get("https://fakestoreapi.com/products")
        .then(res => 
            { 
            setData(res.data);
            console.log(res.data);
          })
        .catch(err => setError(err.message));
}, []);

   
if (error) return <p>Error {error.message}</p>
 
  return (
//     <div>ApiAsync
 
//     {
//     getData.map((items,i)=>(
//         <div key={i.id}>
//             <h1>{items.title}</h1>
//             <img className="w-[200px]" src={items.image} alt="product image" />
//             <b>{items.price}</b>
//             <p>{items.rating["rate"]}</p>
//             <button>Buy</button>
 
 
// {/*button - Show description*/}
//            <button
//             onClick={() => toggleDescription(items.id)}
//             className={`${
//               selectedId === items.id
//                 ? "bg-red-500 hover:bg-red-600"
//                 : "bg-green-500 hover:bg-green-600"
//             } text-white py-1 px-4 rounded-md transition-all`}
//           >
//             {selectedId === items.id ? "Hide Description" : "Show Description"}
//           </button>
 
//           {/* Description section */}
//           <div
//             className={`mt-3 text-sm text-gray-600 transition-all duration-300 ${
//               selectedId === items.id
//                 ? "opacity-100 max-h-40"
//                 : "opacity-0 max-h-0 overflow-hidden"
//             }`}
//           >
//             <p>{items.description}</p>
//           </div>
         
//         </div>
//       ))
//       }
//  </div>

<>
{
   <div>
    <h3>simple api</h3>
    {
        getData.map((items,i)=>(
           <div key={i}>
             <p>{items.title}</p>
           </div>
        ))
    }
   </div> 
}

</>
  )
}
 
export default SimpApi
 
