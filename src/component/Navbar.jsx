// import { useEffect, useState } from 'react';
// import { Link } from 'react-router-dom';
// import logo from '../image/logo.jpeg'
// import {navItems} from "../component/Navbaritem"
// import DropDown from '../component/DropDown.jsx';

// const Navbar = () => {
//      const[dropdown,setDropdown] = useState(false);
//         const [isOpen, setIsOpen] = useState(false);
//         const[username,setusername] = useState("")
//         useEffect(()=>{
//           setusername(localStorage.getItem("username"));
//         },[]);
    
//       const toggleMenu = () => {
//         setIsOpen(!isOpen);
//       };
    
//       const closeMenu = () => {
//         setIsOpen(false);
//       };
    
//   return (
//     <div>
//       <nav className="navbar">
//       <div className="nav-container">
//         {/* Logo/Brand */}
//         <div className="nav-logo">
//           <img src={logo}  alt='hii'/>
//           <Link to="/" onClick={closeMenu}>
//             Event Management
//           </Link>
//           <label onChange={(e)=> setusername(e.target.value)}>{username}</label>
//         </div>

//             <div className="menu-icon" onClick={toggleMenu}>
//           <span className={`bar ${isOpen ? 'open' : ''}`} />
//           <span className={`bar ${isOpen ? 'open' : ''}`} />
//           <span className={`bar ${isOpen ? 'open' : ''}`} />
//         </div>

//         <ul className={`nav-menu ${isOpen ? 'active' : ''}`} >
//           {navItems.map((item) => {
//             if (item.title === "Gallary") {
//               return (
//                 <li
//                   key={item.id}
//                   className={item.cName}
//                   onMouseEnter={() => setDropdown(true)}
//                   onMouseLeave={() => setDropdown(false)}
//                 >
//                   <Link to={item.path}>{item.title}</Link>
//                   {dropdown && <DropDown />}
//                 </li>
//               );
//             }
//             return (
//               <li key={item.id} className={item.cName}>
//                 <Link to={item.path}>{item.title}</Link>
             
//               </li>
//             );
            
//           })}
//         </ul>
        
//       </div>
//     </nav>
//     </div>
//   )
// }

// export default Navbar
