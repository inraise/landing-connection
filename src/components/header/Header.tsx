import MenuComponent from "./MenuComponent";

export default function Header() {
  return (
    <div className='flex justify-between items-center'>
        <img className='w-38.25' src='../src/assets/logo.png' alt='main_logo'/>
        <MenuComponent />
    </div>
  )
}

