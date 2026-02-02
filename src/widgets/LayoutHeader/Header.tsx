import style from '../../styles/Header.module.css';
const Header = () => {
  return (
    <header className={style.header}>
      <div className={style.header_container}>
        <div className={style.header_logo}>Posts App</div>
        <nav className={style.header_nav}>
          <a href="#">Главная</a>
          <a href="#">Профиль</a>
          <a href="#">Выйти</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
