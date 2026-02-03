import { useContext } from 'react';
import ThemeSwitcher from '../../features/ui/ThemeSwitcher';
import style from '../../styles/Header.module.css';
import { ThemeContext } from '../../shared/lib/theme/ThemeContext';
const Header = () => {
  const { theme } = useContext(ThemeContext);
  return (
    <header className={style[`header_${theme}`]}>
      <div className={style.header_container}>
        <div className={style.header_logo}>Posts App</div>
        <nav className={style.header_nav}>
          <a href="#">Главная</a>
          <a href="#">Профиль</a>
          <a href="#">Выйти</a>
          <ThemeSwitcher />
        </nav>
      </div>
    </header>
  );
};

export default Header;
