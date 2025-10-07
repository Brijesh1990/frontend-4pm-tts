import React,{useState,useEffect} from 'react'
import { Chart } from "react-google-charts";
import { Link } from 'react-router-dom';
import axios from 'axios';
export default function Dashboard() {
    // destructuring of data via state 
    const[count,setCount]=useState(0);
    // fetch data via axios.get() using useEffect hooks
    useEffect(()=>{
      axios.get(`http://localhost:3000/addemployee`).then((response)=>{
        setCount(response.data);
      })
    },[count])

  // pie chart module b google
  const data = [
    ["Task", "Hours per Day"],
    ["Work", 9],
    ["Eat", 2],
    ["Commute", 2],
    ["Watch TV", 2],
    ["Sleep", 7],
  ];

  const options = {
    title: "My Daily Activities",
  };

  return (
    <div className='w-full p-5 mt-32 -z-20'>
    <h1 className='text-5xl ms-5'>Dashboard</h1>
    <hr className='border-1 w-55 ms-5' />

    <div className='flex flex-row'>
     <div className='w-1/3 m-5 mt-5 bg-black p-5'>
        <b className='ms-5 text-white text-2xl'><Link to="/admin-login/manage-employee">Total Customers <span className='bg-red-500 p-2 px-2 py-1 rounded-4xl text-sm ms-2'>10</span></Link></b>
     </div>   
    
     <div className='w-1/3 m-5 mt-5 bg-red-500 p-5'>
     <b className='ms-5 text-white text-2xl'>Total Contact <span className='bg-red-500 p-2 px-2 py-1 rounded-4xl text-sm ms-2'>10</span></b>
     </div>   

     <div className='w-1/3 m-5 mt-5 bg-green-500 p-5'>
     <b className='ms-5 text-white text-2xl'>Total Orders <span className='bg-red-500 p-2 px-2 py-1 rounded-4xl text-sm ms-2'>10</span></b>
     </div>   
    </div>  

    
    {/* charts */}
    <div className='bg-white ms-65 mt-10'>
    <Chart
      chartType="PieChart"
      data={data}
      options={options}
      width={"70%"}
      height={"300px"}
    />

    </div>
    </div>
  )
}
