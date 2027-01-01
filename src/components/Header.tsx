import { Link } from 'react-router-dom';


const Header = () => {
  return (
    <header className='header'><h1><Link to="/">Currency Calculator</Link></h1></header>
  );
}

export default Header;
