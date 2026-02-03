import { useContext, useState } from 'react';
import ThemeSwitcher from '../../features/ui/ThemeSwitcher';
import style from '../../styles/Header.module.css';
import { ThemeContext } from '../../shared/lib/theme/ThemeContext';
import Modal from '../../shared/ui/Modal';
import AboutProjectModal from '../../shared/ui/AboutProjectModal';
const Header = () => {
  const { theme } = useContext(ThemeContext);
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <header className={style[`header_${theme}`]}>
        <div className={style.header_container}>
          <div className={style.header_logo}>Posts App</div>
          <nav className={style.header_nav}>
            <button className={style.modal_button} onClick={() => setIsOpen(true)}>
              О проекте
            </button>
            <a href="#">Главная</a>
            <a href="#">Профиль</a>
            <a href="#">Выйти</a>
            <ThemeSwitcher />
          </nav>
        </div>
      </header>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <AboutProjectModal />
      </Modal>
    </>
  );
};

export default Header;
