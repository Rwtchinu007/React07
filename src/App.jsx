import { useState } from "react";
import React from "react";
import Card from "./components/Card";

const App = () => {
  const [user, setUser] = useState("");
  const [image, setImage] = useState("");
  const [jobRole, setJobRole] = useState("");
  const [jobDesc, setJobDesc] = useState("");
  const [data, setData] = useState([]);
  function handleSubmit(e) {
    e.preventDefault();
    console.log("Form Submitted");
    console.log("Username:", user);
    console.log("Image URL:", image);
    console.log("Job Role:", jobRole);
    console.log("Job Description:", jobDesc);
    const oldData = [...data];
          oldData.push({ user, image, jobRole, jobDesc });
          console.log("Data Array:", oldData);
          setData(oldData);
          setUser("");
          setImage("");
          setJobRole("");
          setJobDesc("");
  }
  function handleRemove(index){
    const copyData = [...data];
    copyData.splice(index,1);
    setData(copyData);
  }
  return (
    <div className="h-screen w-full bg-black text-white flex flex-col items-center">
      <form
        onSubmit={(e) => {
          handleSubmit(e);
        }}
        className="p-2 flex flex-wrap justify-center"
      >
        <input
          type="text"
          placeholder="Enter your Username"
          className="w-[45%] rounded bg-gray-700 px-5 py-3 m-2 text-xl "
          value={user}
          onChange={(e) => setUser(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter Image URL"
          className="w-[45%] rounded bg-gray-700 px-5 py-3 m-2 text-xl"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter Job Role"
          className="w-[45%] rounded bg-gray-700 px-5 py-3 m-2 text-xl"
          value={jobRole}
          onChange={(e) => setJobRole(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter Job Description"
          className="w-[45%] rounded bg-gray-700 px-5 py-3 m-2 text-xl"
          value={jobDesc}
          onChange={(e) => setJobDesc(e.target.value)}
        />
        <button className="active:scale-95 duration-200 ease-in-out rounded bg-emerald-400 px-5 py-3 text-white w-[25%] cursor-pointer mt-2 text-xl font-semibold">
          Create User
        </button>
      </form>
      <div className="allCards">
       {data.map((elem,index)=>{
        return(
         <Card key={index} elem={elem} handleRemove={handleRemove} idx={index}/>
        )
       })}
      </div>
    </div>
  );
};

export default App;
