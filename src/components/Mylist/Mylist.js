import './Mylist.css';
import { Gallery } from '../Gallery/Gallery';
import { UserTable } from '../Users/UserTable';

const images = [
  {
    id: 1,
    url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSycpH-bgq2dDki-DOkl3dcWIqxDvBFYZxjsA&s',
    title: 'Фото 1',
    author: 'Кизару',
  },
  {
    id: 2,
    url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4oxT9lLc-h3qVmSHkezaePy_mrOod5idQVg&s',
    title: 'Фото 2',
    author: 'Лаго ди комо',
  },
  {
    id: 3,
    url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsvKCr3oxfb8cku092JtpsIJkxJdRubAbuoQ&s',
    title: 'Фото 3',
    author: 'биг беби тейп',
  },
];

const users = [
  { id: 1, name: 'Кизару', age: 27, city: 'Жмеренка' },
  { id: 2, name: 'Валера', age: 30, city: 'Железный порт' },
  { id: 3, name: 'Елисей', age: 25, city: 'Анапа' },
];

function formatAge(age) {
  return `${age} лет`;
}

export function Mylist() {
  return (
    <div className="Mylist">
      <h2>Галерея</h2>
      <Gallery images={images} />
      <h2>Таблица пользователей</h2>
      <UserTable users={users} formatAge={formatAge} />
    </div>
  );
}
