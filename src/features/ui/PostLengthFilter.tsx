import type { FilterType } from '../lib/filterByLength';
import style from '../../styles/PostLengthFilter.module.css';

interface Props {
  value: FilterType;
  onChange: (value: FilterType) => void;
}
const PostLengthFilter: React.FC<Props> = ({ value, onChange }) => {
  return (
    <div className={style.container}>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as FilterType)}
        id="length-filter">
        <option value="all">Все</option>
        <option value="shortest">Заголовок &darr;</option>
        <option value="longest">Заголовок &uarr;</option>
      </select>
    </div>
  );
};

export default PostLengthFilter;
