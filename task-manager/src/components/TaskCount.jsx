import React from "react";

function TaskCount({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const remaining = total - completed;
  return (
    <div className="space-y-2">
      <h3 className="text-xl font-bold text-blue-600">Stats</h3>
      <div className="bg-white p-4 rounded shadow-inner border border-gray-100">
        <p className="text-lg">
          Total: <span className="font-bold">{total}</span>
        </p>
        <p className="text-lg text-green-600">
          Completed: <span className="font-bold">{completed}</span>
        </p>
      <div className="flex justify-between items-center">
          <span className="text-gray-600">Remaining:</span>
          <span className="font-bold text-orange-500 text-lg">{remaining}</span>
        </div>
      </div>
      
    </div>
  );
}

export default TaskCount;