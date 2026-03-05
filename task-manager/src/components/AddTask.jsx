import React from 'react'
import { useForm } from 'react-hook-form' 

function AddTask({ addnewTask }) {
    const { register, handleSubmit, reset } = useForm();

    const onSubmit = (taskObj) => {
        addnewTask(taskObj);
        reset();
    }
    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <h2 className='text-xl font-bold text-blue-600 mb-4'>Add New Task</h2>
                <input 
                    type="text" 
                    {...register("taskName")} 
                    className='w-full border p-2 rounded mb-3' 
                    placeholder='Type here...'
                />
                <button className='w-full bg-green-500 text-white py-2 rounded hover:bg-green-600'>
                    Add Task
                </button>
            </form>
        </div>
    )
}

export default AddTask