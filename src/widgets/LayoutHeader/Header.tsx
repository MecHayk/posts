import { useContext, useState } from 'react';
import ThemeSwitcher from '../../features/ui/ThemeSwitcher';
import style from '../../styles/Header.module.css';
import { ThemeContext } from '../../shared/lib/theme/ThemeContext';
import Modal from '../../shared/ui/Modal';
import { Link, NavLink } from 'react-router';
const Header = () => {
  const { theme } = useContext(ThemeContext);
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <header className={style[`header_${theme}`]}>
        <div className={style.header_container}>
          <div>
            <Link className={style.header_logo} to={'/'}>
              Posts App
            </Link>
          </div>
          <nav className={style.header_nav}>
            <button className={style.modal_button} onClick={() => setIsOpen(true)}>
              О проекте
            </button>
            <NavLink
              className={({ isActive }) => (isActive ? style.active_link : style.link)}
              to={'/'}>
              Главная
            </NavLink>
            <NavLink
              className={({ isActive }) => (isActive ? style.active_link : style.link)}
              to={'/allUsers'}>
              Пользователи
            </NavLink>
            <NavLink
              className={({ isActive }) => (isActive ? style.active_link : style.link)}
              to={'/profile'}>
              Профиль
            </NavLink>
            <NavLink
              className={({ isActive }) => (isActive ? style.active_link : style.link)}
              to={'/settings'}>
              Настройки
            </NavLink>
            <NavLink
              className={({ isActive }) => (isActive ? style.active_link : style.link)}
              to={'/logout'}>
              Выход
            </NavLink>
            <ThemeSwitcher />
          </nav>
        </div>
      </header>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <Modal.Header>
          <h2 className={style.modal_header}>О проекте</h2>
        </Modal.Header>
        <Modal.Body>
          <p className={style.modal_body}>Этот учебный проект демонстрирует работу с React</p>
        </Modal.Body>
        <Modal.Footer>
          <p className={style.modal_footer}>Стэк: Vite + React + TypeScript</p>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default Header;
