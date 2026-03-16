import { useEffect, useState } from "react"

export default function Todo() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [todos, setTodos] = useState([]);
    const [error, setError] = useState("");
    const [editid, setEditTd] = useState(-1);
    const [msg, setMsg] = useState("");

    //edit
    const [editTitle, setEditTitle] = useState("");
    const [editDescription, setEditDescription] = useState("");

    const apiUrl = "https://mern-todo-backend-8l5y.onrender.com"
    // https://mern-todo-backend-8l5y.onrender.com

    // const handleSubmit = () => {
    //     setError("")
    //     //check inputs
    //     if (title.trim() !== '' && description.trim() !== '') {
    //         fetch(apiUrl + "/todos", {
    //             method: "POST",
    //             headers: {
    //                 'content-type': 'application/json'
    //             },
    //             body: JSON.stringify({ title, description })
    //         }).then((res) => {
    //             if (res.ok) {
    //                 //add iem to list
    //                 setTodos([...todos, { title, description }])
    //                 setTitle("");
    //                 setDescription("");
    //                 setMsg("Item Added Successfully")
    //                 setTimeout(() => {
    //                     setMsg("")
    //                 }, 3500)
    //             } else {
    //                 //set error
    //                 setError("Unable to create todo list")
    //             }
    //         }).catch(() => {
    //             setError("Unable to create todo list")
    //         })
    //     }
    // }

    const handleSubmit = () => {
    setError("");
    if (title.trim() !== "" && description.trim() !== "") {
        fetch(apiUrl + "/todos", {
            method: "POST",
            headers: {
                "content-type": "application/json",
            },
            body: JSON.stringify({ title, description }),
        })
            .then((res) => res.json())
            .then((newTodo) => {
                if (newTodo && newTodo._id) {
                    setTodos([...todos, newTodo]); // add real MongoDB item with _id
                    setTitle("");
                    setDescription("");
                    setMsg("Item Added Successfully");
                    setTimeout(() => {
                        setMsg("");
                    }, 3500);
                } else {
                    setError("Unable to create todo list");
                }
            })
            .catch(() => {
                setError("Unable to create todo list");
            });
    }
};


    useEffect(() => {
        getItems()
    }, [])
    const getItems = () => {
        fetch(apiUrl + '/todos')
            .then((res) => res.json())
            .then((res) => {
                setTodos(res)
            })
    }

    const handleEdit =(item)=>{
        setEditTd(item._id); 
        setEditTitle(item.title); 
        setEditDescription(item.description)
    }
    const handleUpdate =()=> {
        setError("")
        //check inputs
        if (editTitle.trim() !== '' && editDescription.trim() !== '') {
            fetch(apiUrl + "/todos/"+editid, {
                method: "PUT",
                headers: {
                    'content-type': 'application/json'
                },
                body: JSON.stringify({ title: editTitle, description: editDescription })
            }).then((res) => {
                if (res.ok) {
                    //update item to list
                   const updatedTodos =  todos.map((item) => {
                        if(item._id === editid){
                            item.title = editTitle;
                            item.description = editDescription;
                        }
                        return item;
                    })
                    setTodos(updatedTodos)
                    setMsg("Item Updated Successfully")
                    setEditTitle("");
                    setEditDescription("");
                    setTimeout(() => {
                        setMsg("")
                    }, 3500)

                    setEditTd(-1)
                } else {
                    //set error
                    setError("Unable to create todo list")
                }
            }).catch(() => {
                setError("Unable to create todo list")
            })
        }

    }
    const handleEditCancel =()=>{
        setEditTd(-1)
    }
    const handleDelete =(id)=>{
        if(window.confirm("Are you Sure!")){
            fetch(apiUrl+'/todos/'+id, {
                method : "DELETE"
            }).then(()=>{
                const updatedTodos =  todos.filter((item)=> item._id !== id)
                setTodos(updatedTodos)
            })
        }
    }


    return <>
        <div className="row p-3 bg-success text-light text-center mb-4">
            <h1 className="">ToDo for to do</h1>
        </div>

        <div className="row">
            <h3>Add Your Task </h3>
            {msg && <p className="text-success">{msg}</p>}
            <div className="form-group d-flex gap-2">
                <input placeholder="Task Title" onChange={(e) => setTitle(e.target.value)} value={title} className="form-control" type="text"></input>
                <input placeholder="Description" onChange={(e) => setDescription(e.target.value)} value={description} className="form-control" type="text"></input>
                <button className="btn btn-dark" onClick={handleSubmit}>Submit</button>
            </div>
            {error && <p className="text-danger">{error}</p>}
        </div>

        <div className="row mt-3">
            <h3>Tasks</h3>
            <div className="col-md-8">
                <ul className="list-group">
                {
                    todos.map((item) =>
                        <li className="list-group-item  bg-info d-flex justify-content-between align-items-center my-2">
                            <div className="d-flex flex-column me-2">
                                {
                                    editid === -1 || editid !== item._id ? <>
                                        <span className="fw-bold">{item.title}</span>
                                        <span className="">{item.description}</span>
                                    </> : <>
                                        <div className="form-group d-flex gap-2">
                                            <input placeholder="Task Title" onChange={(e) => setEditTitle(e.target.value)} value={editTitle} className="form-control" type="text"></input>
                                            <input placeholder="Description" onChange={(e) => setEditDescription(e.target.value)} value={editDescription} className="form-control" type="text"></input>
                                        </div>
                                    </>
                                }

                            </div>

                            <div className="d-flex gap-2">
                               { editid === -1 || editid !== item._id ? <button className="btn btn-warning" onClick={()=>handleEdit(item)}>Edit</button>:<button onClick={handleUpdate} className="btn btn-warning">Update</button>} 
                                 { editid === -1 ? <button className="btn btn-danger" onClick={()=> handleDelete(item._id)}>Delete</button>:
                                <button className="btn btn-danger" onClick={handleEditCancel}>Cancel</button>}

                            </div>
                        </li>
                    )
                }


            </ul>
            </div>
            
        </div>
    </>
}