import { useContext } from 'react';
import style from '../../styles/Footer.module.css';
import { ThemeContext } from '../../shared/lib/theme/ThemeContext';
const Footer = () => {
  const { theme } = useContext(ThemeContext);
  return (
    <footer className={style[`footer_${theme}`]}>
      <div className={style.footer_container}>2026 PostApp. Все права защищены.</div>
    </footer>
  );
};
export default Footer;
