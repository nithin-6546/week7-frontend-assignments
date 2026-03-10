import { useState } from "react";
import AddTask from "./AddTask";
import TaskCount from "./TaskCount";
import TaskList from "./TaskList";

function TaskManager() {
  const [tasks, setTasks] = useState([]);

  const addnewTask = (taskObj) => {
    // Ensuring every new task starts as incomplete
    setTasks([...tasks, { ...taskObj, completed: false }]);
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter((task) => task.id !== taskId));
  };

  const toggleComplete = (taskId) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
        <h1 className="bg-blue-600 text-white py-4 text-3xl font-bold text-center">
          Task Manager
        </h1>
        <div className="flex flex-col md:flex-row justify-around p-8 gap-5">
          <div className="flex-1 bg-gray-50 p-5 rounded border">
            <AddTask addnewTask={addnewTask} />
          </div>

          <div className="flex-1 bg-gray-50 p-5 rounded border text-center">
            <TaskCount tasks={tasks} />
          </div>

          <div className="flex-1 bg-gray-50 p-5 rounded border">
            <TaskList
              tasks={tasks}
              deleteTask={deleteTask}
              toggleComplete={toggleComplete}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default TaskManager;