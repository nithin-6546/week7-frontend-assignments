import React from 'react'

function TaskList({ tasks }) {
return (
    <div>
        <h3 className='text-xl font-bold text-blue-600 mb-3'>List</h3>
        {tasks.length === 0 ? (
            <p className="text-gray-400">No tasks yet</p>
        ) : (
            <ul className="space-y-2">
                {tasks.map((taskObj, index) => (
                    <li key={index} className='bg-white p-2 border-l-4 border-blue-500 shadow-sm'>
                        {taskObj.taskName}
                    </li>
                ))}
            </ul>
        )}
    </div>
)
}

export default TaskList