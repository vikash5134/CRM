import { useState, useEffect } from "react";
import axios from "axios";
function Table() {
    const[name,setName]=useState("");
    const[username,setUsername]=useState("");
    const[user,setUser]=useState([]);
    const API_URL="https://jsonplaceholder.typicode.com/users";

    const fetchData=async()=>{
        const res = await axios.get(API_URL);
        setUser(res.data);
    }
    const handleAdd=async()=>{
        const useradd={
            name:name,
            username:username
        }
        const res=await axios.post(API_URL,useradd)
        setUser([...user,res.data])
        // alert("done")
        setTimeout(()=>{
            setUsername("")
        },3000)
        setName("")
    }
    const handleDelete=async(id)=>{
        await axios.delete(`${API_URL}/${id}`);
        setUser(user.filter((user)=>user.id!==id));
        setTimeout(() => {
            alert("deleted")
        },2000);
    }
    const handleEdit=(item)=> {
    setName(item.name);
    setUsername(item.username);
    }
    // const handleEdit=async(edit)=>{
    //     const useradd={
    //         name:name,
    //         username:username
    //     }
    //     const res=await axios.put(API_URL,useradd)
    //     setUser(user.map((user)=>(user.id==edit.Id ?{...user,name:name,username:username}:user)))
    // }

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <div>
        <center>
        <lable>Name :</lable>
        <input type="text" value={name} onChange={(e)=>setName(e.target.value)}/> <br/>
        <lable>UserName :</lable>
        <input type="text" value={username} onChange={(e)=>setUsername(e.target.value)}/><br/>
        <button onClick={handleAdd}>Add</button>
        <button >Update</button>
        </center>
        <table border="1" >
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Name</th>
                    <th>UserName</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {user.map((item)=>
                <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.name}</td>
                    <td>{item.username}</td>
                    <td>
                        <button onClick={()=>handleEdit(item)}>Edit</button>
                        <button onClick={()=>handleDelete(item.id)}>Delete</button>
                    </td>
                </tr>
                )}
            </tbody>
        </table>
        </div>
    )
}
export default Table