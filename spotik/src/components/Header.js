import { useState } from 'react';

// Компонент - это просто функция, которая возвращает JSX он же html
import'./Header.css';
function Header(){
    const webSiteTitle = "Musipoty - музон"
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    function handleLoginClick(){
        setIsLoggedIn(!isLoggedIn);
    }
  
    return(
        <header className="header">
            <div className="logo">
                {webSiteTitle}
            </div>
            <button className="login-btn" onClick={handleLoginClick}>
                {isLoggedIn ? 'Выйти' : 'Войти'}
            </button>
        </header>
    );
}

export default Header;