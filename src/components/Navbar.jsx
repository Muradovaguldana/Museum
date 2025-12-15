

function Navbar (){
  return(
    <nav>
      <a href="#" className='logo'>
       {/* <img src="https://images.vexels.com/media/users/3/142789/isolated/preview/2bfb04ad814c4995f0c537c68db5cd0b-multicolor-swirls-circle-logo.png" alt="logo" className='logo' /> */}
       <img src="https://historical-museum.uz/logo.png" alt="logo" className='logo' />
      </a>

      <ul>
        <li>
          <a href="#exhibitions">Exhibitions</a>
        </li>
        <li>
          <a href="#exhibitions">Events</a>
        </li>
        <li>
          <a href="#exhibitions">About</a>
        </li>
        <li>
          <a href="#exhibitions">Collections</a>
        </li>
        <li>
          <a href="#exhibitions">News</a>
        </li>
        <li>
          <a href="#exhibitions">Contact</a>
        </li>
      </ul>

      <div className="right">
         <button>En</button>
      <a href="#admin">Admin </a>
      </div>
    </nav>
  )
}

export default Navbar
