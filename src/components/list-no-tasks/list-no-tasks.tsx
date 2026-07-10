import clipboard from '../../assets/clipboard.svg';

export function ListNoTasks() {
    return (
       

            <div className='flex flex-col items-center justify-center px-6 py-16 border border-gray-400 rounded-md'>
                <div className='flex flex-col items-center justify-center pb-4'>
                    <img src={clipboard} alt="Clipboard" />
                </div>
                <p className='font-bold text-gray-300'>Você ainda não tem tarefas cadastradas</p>
                <p className='text-gray-300'>Crie tarefas e organize seus itens a fazer</p>
            </div>
    
    )
}