import Lightbox from 'yet-another-react-lightbox';
import Zoom from 'yet-another-react-lightbox/plugins/zoom';
import 'yet-another-react-lightbox/styles.css';

interface GalleryLightboxProps {
  slides: { src: string }[];
  index: number;
  onClose: () => void;
}

export default function GalleryLightbox({
  slides,
  index,
  onClose,
}: GalleryLightboxProps) {
  return (
    <Lightbox
      open
      close={onClose}
      slides={slides}
      index={index}
      plugins={[Zoom]}
      styles={{ root: { zIndex: 1500 } }}
    />
  );
}
