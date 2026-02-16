export function UserRow(props) {
  const { user, formattedAge, young } = props;
  const rowClassName = young ? 'user-row user-row-young' : 'user-row';

  return (
    <tr className={rowClassName}>
      <td>{user.name}</td>
      <td>{formattedAge}</td>
      <td>{user.city}</td>
    </tr>
  );
}
