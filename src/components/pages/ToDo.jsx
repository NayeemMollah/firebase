import React, { useEffect, useState } from 'react'
import { getDatabase, push, ref, set, onValue, remove} from "firebase/database";
import { Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow } from "flowbite-react";

const ToDo = () => {

    const [task, setTask] = useState("")
    const [taskerror, setTaskerror] = useState("")
    const db = getDatabase();
    const [viewtask, setViewtask] = useState([])

    const handleTaskInput = (e) => {
        // alert(e.target.value)
        setTask(e.target.value)
    }
    const handleTaskbtn = () => {

        if (!task) {
            setTaskerror("Task Is Missing")
        }
        else {
            set(push(ref(db, 'nayeem/')), {
                name: task,

            }).then(() => {
              setTask("")
            }).catch(() => {
                alert("error")
            });
        }
    }

    // Read Data 
    useEffect(() => {
        const todotaskRef = ref(db, 'nayeem/');
        onValue(todotaskRef, (snapshot) => {
            // const data = snapshot.val();
            // updateStarCount(postElement, data);
            // console.log(snapshot.val());
            let arr = []
            snapshot.forEach((item) => {
                // console.log(item.val());
                arr.push({...item.val(), id:item.key})

            })
            setViewtask(arr)
        });
    }, []);
    // Read Data \

    // Delete 
    const handlebtn = (id)=>{
        remove(ref(db, 'nayeem/' + id))
    }
    // Delete 

    return (
        <>
            <div className="bg-amber-500 py-10">
                <div className="text-center">
                    <div className=''>
                        <input value={task} onChange={handleTaskInput} type="text" placeholder='Task Your Name' className='bg-teal-500 w-[500px] py-[10px] text-white text-center' />
                    </div>

                    {taskerror &&
                        <button className='bg-red-600 w-[500px] py-[10px] text-white text-center cursor-pointer mt-4'>
                            {taskerror}
                        </button>
                    }

                    <div className="">
                        <button onClick={handleTaskbtn} className='bg-teal-500 w-[500px] py-[10px] text-white text-center cursor-pointer mt-4'>Submite</button>
                    </div>
                </div>
                {/* ====================================================== */}
                <div className="max-w-[1170px] m-auto mt-6">
                    <Table className=' bg-teal-700'>
                        <TableHead>
                            <TableRow className='text-black'>
                                <TableHeadCell>Product name</TableHeadCell>
                                <TableHeadCell>Color</TableHeadCell>
                                <TableHeadCell>Category</TableHeadCell>
                            </TableRow>
                        </TableHead>
                        {/* ==============================  */}
                        <ul className="space-y-4 mt-[20px]">
                            {viewtask.map((item, i) => (
                                <li className="flex justify-between items-center border rounded px-4 py-2 bg-gray-50">
                                    <span className="text-gray-800">{i + 1} {item.name}</span>
                                    <div className="space-x-2">
                                        <button className="text-blue-500 hover:underline">Edit</button>
                                        <button onClick={()=>{handlebtn(item.id)}} className="text-red-500 hover:underline">Delete</button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                        {/* ==============================  */}


                    </Table>
                </div>

            </div >
        </>
    )
}

export default ToDo