import { UserRow } from './UserRow';
import '../Mylist/Mylist.css';

export function UserTable(props) {
  const { users, formatAge } = props;

  if (!users.length) {
    return <p>Пользователи отсутствуют</p>;
  }

  return (
    <table className="user-table">
      <thead>
        <tr>
          <th>Имя</th>
          <th>Возраст</th>
          <th>Город</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) => (
          <UserRow
            key={user.id}
            user={user}
            formattedAge={formatAge(user.age)}
            young={user.age < 25}
          />
        ))}
      </tbody>
    </table>
  );
}
