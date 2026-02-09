import { useContext } from 'react';
import style from '../../styles/ThemeSwitcher.module.css';
import { ThemeContext } from '../../shared/lib/theme/ThemeContext';

const ThemeSwitcher = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button className={style[`switcher_${theme}`]} onClick={toggleTheme}>
      {theme === 'light' ? '🌙' : '🔆'}
    </button>
  );
};

export default ThemeSwitcher;
