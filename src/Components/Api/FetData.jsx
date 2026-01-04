import React, { useEffect, useState } from 'react'

function FetData() {

    const [product,setProduct] = useState([]);
    const [error,setError]= useState();
    const dataFetch = async()=>{
        try {
            const response = await fetch("https://fakestoreapi.com/products");
            if(!response.ok){
                throw new Error("failed to fetch data");  
            }
            const data = await response.json();
            setProduct(data)
            console.log(data); 
        } catch (err) {
            setError(err.message)
        }
    }

    useEffect(() => {
      dataFetch();
    }, [])
    
  return (
    <div>
        {error && <p> Error {error}</p>}
        
        {product && product.map ((item)=>(
            <ul>
                <li>
                 <img alt='image' style={{width:'200px'}} src={item.image}/>  
                 <p>{item.title}</p>  
                </li> 
                <button>buy</button>           
            </ul>
        ))}
      
        <h1>FetchData</h1>
    </div>
  )
}

export default FetData