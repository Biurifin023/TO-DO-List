import { FaTrash, FaCheck } from "react-icons/fa"
import { ListNoTasks } from "../list-no-tasks/list-no-tasks"

type Task = {
    id: string;
    title: string;
    completed: boolean;
}

export function ListTasks({ tasks, onToggleTask, onRemoveTask }: { tasks: Task[], onToggleTask: (id: string) => void, onRemoveTask: (id: string) => void }) {
    return (
        <div className="flex flex-col gap-4 p-6 md:w-1/2 mx-auto">
            {
            tasks.length === 0 ? (
                <ListNoTasks />
            ) : (
            tasks.map(task => (
                <div key={task.id} className="flex items-center gap-2 justify-between bg-gray-500 p-4 rounded-md">
                <button
                    onClick={() => onToggleTask(task.id)}
                    type="button"
                    aria-label="Marcar tarefa como concluída"
                    className="w-4 h-4 rounded-full border-2 border-blue flex items-center justify-center hover:border-blue-dark transition-colors mr-2 cursor-pointer"> {task.completed ? (
                        <FaCheck className="bg-blue w-4 h-4 text-white rounded-full p-0.5 hover:bg-blue-dark transition-colors" />
                    ) : (
                        <span className="w-4 h-4 rounded-full bg-blue opacity-0" />
                    )}
                </button>
                
                <p className= {task.completed ? "text-gray-300 line-through" : "text-gray-100"}>
                    {task.title}
                </p>
                
                <button 
                type="button" 
                className="text-gray-300 hover:text-danger cursor-pointer"
                onClick={() => onRemoveTask(task.id)}>
                    <FaTrash />
                </button>
                </div>
            ))
            )}
        </div>
    )
}