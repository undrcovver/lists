export function GalleryItem(props) {
  const { item } = props;

  return (
    <li className="gallery-item">
      <img className="gallery-image" src={item.url} alt={item.title} />
      <p className="gallery-title">{item.title}</p>
      <p className="gallery-author">{item.author}</p>
    </li>
  );
}
