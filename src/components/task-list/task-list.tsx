export function TaskList() {
    return (
        <div className='flex flex-col gap-4 p-6 pt-16 md:w-1/2 mx-auto'>
            <div className='flex items-center justify-between'>
                <div className='flex items-center gap-2'>
                    <p className='font-bold text-blue'>Tarefas criadas</p> <span className='bg-gray-400 text-gray-200 rounded-full px-2 py-1'>0</span>
                </div>
                <div className='flex items-center gap-2'>
                    <p className='font-bold text-purple'>Concluídas</p> <span className='bg-gray-400 text-gray-200 rounded-full px-2 py-1'>0</span>
                </div>
            </div>
        </div>
    )
}