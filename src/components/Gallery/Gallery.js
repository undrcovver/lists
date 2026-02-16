import { GalleryItem } from "./GalleryItem";
import "../Mylist/Mylist.css";

export function Gallery(props) {
  const { images } = props;

  if (!images.length) {
    return <p>Нет изображений для отображения</p>;
  }

  return (
    <ul className="gallery">
      {images.map((item) => (
        <GalleryItem key={item.id} item={item} />
      ))}
    </ul>
  );
}
