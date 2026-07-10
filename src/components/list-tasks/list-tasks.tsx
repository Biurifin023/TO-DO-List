import { FaTrash, FaCheck } from "react-icons/fa";

export function ListTasks() {
    return (
        <div className="flex flex-col gap-4 p-6 md:w-1/2 mx-auto">
            <div className="flex items-center gap-2 justify-between bg-gray-500 p-4 rounded-md">
                <button
                    type="button"
                    aria-label="Marcar tarefa como concluída"
                    className="w-4 h-4 rounded-full border-2 border-blue flex items-center justify-center hover:border-blue-dark transition-colors mr-2 cursor-pointer">
                    <span className="w-4 h-4 rounded-full bg-blue opacity-0" />
                </button>
                <p className="text-gray-100">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.</p>
                <button className="text-gray-300 hover:text-danger cursor-pointer">
                    <FaTrash />
                </button>
            </div>

            <div className="flex items-center gap-2 justify-between bg-gray-500 p-4 rounded-md">
                <button
                    type="button"
                    aria-label="Marcar tarefa como concluída"
                    aria-pressed="true"
                    className="w-4 h-4 rounded-full border-2 border-blue flex items-center justify-center hover:border-blue-dark transition-colors mr-2 cursor-pointer">
                    <FaCheck className="bg-blue w-4 h-4 text-white rounded-full p-0.5 hover:bg-blue-dark transition-colors" />
                </button>
                <p className="text-gray-300 line-through">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.</p>
                <button className="text-gray-300 hover:text-danger cursor-pointer">
                    <FaTrash />
                </button>
            </div>     
        </div>
    )
}