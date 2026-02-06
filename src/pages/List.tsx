import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


type Movie={
  id: number;
  title: string;
  poster: string;
  duration: number;
  category: string;
};
function ListPage() {
const[movies,setMovies]=useState<Movie[]>([]);
const navigate = useNavigate();
useEffect(()=>{
  const getAll=async()=>{
    try{
      const{data}=await axios.get("http://localhost:3000/movies" );
      setMovies(data);
    }catch(error){
      console.log(error);
    }
  };
  getAll();
},[]);

const handleDelete=async (id:number)=>{
  if(!window.confirm("Ban co chac chan muon xoa khong"))return;
  try{
    await axios.delete(`http://localhost:3000/movies/${id}`);
    alert("Xoa thanh cong");
    setMovies(movies.filter((item)=>item.id!== id));
  }catch(error){
    console.log(error);
    alert("Xoa that bai");
  }
}

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Danh sách</h1>

      <div className="overflow-x-auto">
        <table className="w-full border border-gray-300 rounded-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 border border-gray-300 text-left">ID</th>
              <th className="px-4 py-2 border border-gray-300 text-left">
                Name
              </th>
              <th className="px-4 py-2 border border-gray-300 text-left">
                Poster
              </th>
              <th className="px-4 py-2 border border-gray-300 text-left">
                Duration
              </th>
              <th className="px-4 py-2 border border-gray-300 text-left">
                Category
              </th>
            </tr>
          </thead>

          <tbody>
            {movies.map((item)=>(
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-4 py-2 border border-gray-300">{item.id}</td>
              <td className="px-4 py-2 border border-gray-300">{item.title}</td>
              <td className="px-4 py-2 border border-gray-300">{item.poster}</td>
              <td className="px-4 py-2 border border-gray-300">{item.duration}</td>
              <td className="px-4 py-2 border border-gray-300">{item.category}</td>
              <td className="px-4 py-2 border border-gray-300">
                <button onClick={() => navigate(`/edit/${item.id}`)}className="text-blue-600 hover:underline">Edit</button>
                <button onClick={()=>handleDelete(item.id)}className="text-red-600 hover:underline">Delete</button>
              </td>
            </tr>
            ))}
            {movies.length===0 && (
              <tr>
                <td colSpan={6} className="text-center">Khong co du lieu</td>
              </tr>
            )}
            
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ListPage;
