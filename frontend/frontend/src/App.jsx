import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [username,setUsername] = useState("");
  const [password,setPassword] = useState("");
  const [token,setToken] = useState(
    localStorage.getItem("token")
  );

  const [courses,setCourses] = useState([]);
  const [title,setTitle] = useState("");

  // LOGIN
  const login = async () => {
    const res = await fetch(
      "http://localhost:3000/api/auth/login",
      {
        method:"POST",
        headers:{
          "Content-Type":"application/json"
        },
        body:JSON.stringify({
          username,
          password
        })
      }
    );

    const data = await res.json();

    if(data.accessToken){
      localStorage.setItem("token",data.accessToken);
      setToken(data.accessToken);
    }else{
      alert("Login gagal");
    }
  };

  // GET
  const getCourses = async () => {
    const res = await fetch(
      "http://localhost:3000/api/courses",
      {
        headers:{
          "Authorization":
          `Bearer ${token}`
        }
      }
    );
    const data = await res.json();
    setCourses(data);
  };

  // CREATE
  const addCourse = async () => {
    await fetch(
      "http://localhost:3000/api/courses",
      {
        method:"POST",
        headers:{
          "Content-Type":"application/json",
          "Authorization":
          `Bearer ${token}`
        },
        body:JSON.stringify({
          title,
          description:"Frontend",
          instructor:"Admin",
          price:100
        })
      }
    );
    setTitle("");
    getCourses();
  };

  // DELETE
  const deleteCourse = async (id) => {
    await fetch(
      `http://localhost:3000/api/courses/${id}`,
      {
        method:"DELETE",
        headers:{
          "Authorization":
          `Bearer ${token}`
        }
      }
    );
    getCourses();
  };

  useEffect(()=>{
    if(token) getCourses();
  },[token]);

  // LOGIN PAGE
  if(!token){
  return(
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 p-6">
      
      <div className="bg-white p-8 rounded-2xl shadow-xl w-80 animate-fade-in">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-700">
          Login Admin
        </h2>

        <input
          className="border rounded-lg p-3 w-full mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Username"
          onChange={e=>setUsername(e.target.value)}
        />

        <input
          className="border rounded-lg p-3 w-full mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
          type="password"
          placeholder="Password"
          onChange={e=>setPassword(e.target.value)}
        />

        <button
          onClick={login}
          className="bg-blue-500 hover:bg-blue-600 transition text-white w-full py-3 rounded-lg font-semibold"
        >
          Login
        </button>
      </div>

    </div>
  );
}

  // DASHBOARD
  return(
  <div className="h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 p-6">

    {/* HEADER */}
    <div className="bg-white p-4 rounded-xl shadow flex justify-between items-center mb-6">
      <h2 className="text-xl font-bold text-gray-700">
        Course Dashboard
      </h2>

      <button
        className="bg-red-500 hover:bg-red-600 transition text-white px-4 py-2 rounded-lg"
        onClick={()=>{
          localStorage.removeItem("token");
          setToken(null);
        }}
      >
        Logout
      </button>
    </div>

    {/* INPUT */}
    <div className="bg-white p-4 rounded-xl shadow mb-6 flex gap-2">
      <input
        className="border rounded-lg p-2 flex-1 focus:outline-none focus:ring-2 focus:ring-green-400"
        value={title}
        onChange={e=>setTitle(e.target.value)}
        placeholder="Judul course"
      />

      <button
        onClick={addCourse}
        className="bg-green-500 hover:bg-green-600 transition text-white px-5 py-2 rounded-lg"
      >
        Tambah
      </button>
    </div>

    {/* LIST COURSE */}
    <div className="grid md:grid-cols-2 gap-4">
      {courses.map(c=>(
        <div
          key={c._id}
          className="bg-white p-4 rounded-xl shadow flex justify-between items-center"
        >
          <p className="font-medium text-gray-700">
            {c.title}
          </p>

          <button
            className="text-red-500 hover:text-red-700"
            onClick={()=>deleteCourse(c._id)}
          >
            Hapus
          </button>
        </div>
      ))}
    </div>

  </div>
);
}