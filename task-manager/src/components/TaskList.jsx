import React from "react";

function TaskList({ tasks, deleteTask, toggleComplete }) {
  return (
    <div>
      <h3 className="text-xl font-bold text-blue-600 mb-3">List</h3>
      {tasks.length === 0 ? (
        <p className="text-gray-400 italic text-center">No tasks yet</p>
      ) : (
        <ul className="space-y-2">
          {tasks.map((taskObj) => (
            <li
              key={taskObj.id}
              className={`bg-white p-2 border-l-4 ${
                taskObj.completed ? "border-green-500" : "border-blue-500"
              } shadow-sm flex justify-between items-center transition-all`}
            >
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={taskObj.completed}
                  onChange={() => toggleComplete(taskObj.id)}
                  className="w-4 h-4 cursor-pointer"
                />
                <span
                  className={
                    taskObj.completed ? "line-through text-gray-400" : "text-gray-800"
                  }
                >
                  {taskObj.taskName}
                </span>
              </div>
              <button
                onClick={() => deleteTask(taskObj.id)}
                className="text-red-500 hover:text-red-700 text-sm font-bold ml-2"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskList;