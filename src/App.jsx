import './App.css'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Section from './components/Section.jsx'
import { sectionData } from "./constants/index.js"
 import { useState,useEffect} from 'react'
import './styles/loader.css'
import User from './components/User.jsx'
// import Aside from './Aside.jsx'

function App() {
	const [users, setUsers] = useState([]); //undefined
	const [loader, setLoader] = useState(true);
	
	useEffect(() => {
		fetch("https://fakestoreapi.com/users")
			.then((response) => response.json())
			.then((data) => {
				setUsers(data)
				console.log(data)
			}) // object.array -->console
			.catch((err) => console.error(err))
			.finally(() => setLoader(false));
	}, []);

	return (
		<div>
			{/* <Navbar />
		<Section data={sectionData} number={2025}/>  
		<Footer /> */}
			{/* <Footer />
		<Aside/> */}
			<ol>
				{
					loader ?
						<div className='container'>
							<div className='loader'></div>
						</div>
						:
						users.map((user, index) => (
							<User key={index} name={user.name.firstname} />
						))
				}
			</ol>
		</div>
	);
}


export default App

