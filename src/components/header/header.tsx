import logo from '../../assets/logo.svg';

export function Header() {
    return (
        <header>
            <div className='flex items-center justify-center bg-black p-18'>
            <img src={logo} alt="Logo" />
            </div>
        </header>
    )
}