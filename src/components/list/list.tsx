import clipboard from '../../assets/clipboard.svg';

export function ListNoTasks() {
    return (
        <div className='hidden flex flex-col gap-4 p-6 pt-16 md:w-1/2 mx-auto'>
            <div className='flex items-center justify-between'>
                <div className='flex items-center gap-2'>
                    <p className='font-bold text-blue'>Tarefas criadas</p> <span className='bg-gray-400 text-gray-200 rounded-full px-2 py-1'>0</span>
                </div>
                <div className='flex items-center gap-2'>
                    <p className='font-bold text-purple'>Concluídas</p> <span className='bg-gray-400 text-gray-200 rounded-full px-2 py-1'>0</span>
                </div>
            </div>

            <div className='flex flex-col items-center justify-center px-6 py-16 border border-gray-400 rounded-md'>
                <div className='flex flex-col items-center justify-center pb-4'>
                    <img src={clipboard} alt="Clipboard" />
                </div>
                <p className='font-bold text-gray-300'>Você ainda não tem tarefas cadastradas</p>
                <p className='text-gray-300'>Crie tarefas e organize seus itens a fazer</p>
            </div>
        </div>
    )
}