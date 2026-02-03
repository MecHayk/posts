import style from '../../styles/AboutProjectModal.module.css';
const AboutProjectModal = () => {
  return (
    <div className={style.about_project_modal}>
      <h2>О проекте</h2>
      <p>Этот учебный проект демонстрирует работу с React</p>
      <p>Стэк: Vite + React + TypeScript </p>
    </div>
  );
};

export default AboutProjectModal;
