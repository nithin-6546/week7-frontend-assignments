import React from "react";
import { useForm } from "react-hook-form";

function AddTask({ addnewTask }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = (taskObj) => {
    const taskWithId = {
      ...taskObj,
      id: Date.now(),
    };
    addnewTask(taskWithId);
    reset();
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <h2 className="text-xl font-bold text-blue-600 mb-4">Add New Task</h2>
        <input
          type="text"
          {...register("taskName", {
            required: "Task is empty! Please enter a task",
            minLength: {
              value: 3,
              message: "Must be at least 3 characters",
            },
          })}
          className={`w-full border p-2 rounded ${errors.taskName ? 'border-red-500' : 'mb-3'}`}
          placeholder="Type here..."
        />
        {errors.taskName && (
          <p className="text-red-500 text-sm mb-3 mt-1">
            {errors.taskName.message}
          </p>
        )}
        <button className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600 transition-colors">
          Add Task
        </button>
      </form>
    </div>
  );
}

export default AddTask;