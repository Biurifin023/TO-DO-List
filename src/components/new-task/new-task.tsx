import { FaPlus } from 'react-icons/fa';
export function NewTask() {
    return (
        <div className='flex flex-wrap gap-2 items-center justify-center p-6 absolute top-48 -translate-y-1/2 left-0 right-0 md:w-1/2 mx-auto'>
            <input 
            className='flex-1 border border-none bg-gray-500 text-white text-sm px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-dark'
            type="text" 
            placeholder="Adicione uma nova tarefa" />
            <button 
            type="submit" 
            className='bg-blue-dark text-white font-bold text-sm px-4 py-2 rounded-md hover:bg-blue transition-colors cursor-pointer flex items-center gap-2'>Criar <FaPlus size={13} /></button>
        </div>
    )
}