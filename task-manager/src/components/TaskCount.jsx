import React from 'react'

function TaskCount({ tasks }) {
  return (
    <div>
        <h3 className='text-xl font-bold text-blue-600 mb-3'>Total Tasks</h3>
        <p className='text-5xl font-bold text-gray-700'>{tasks.length}</p>
    </div>
  )
}

export default TaskCount