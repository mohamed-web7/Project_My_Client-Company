import PropTypes from 'prop-types';
import Image from './Image.jsx';
import './Image.css';

/**
 * <Figure>
 * Image + optional caption. Used for product detail "details" rows.
 */
export default function Figure({
  src,
  alt,
  caption,
  ratio = '4 / 3',
  className = '',
}) {
  return (
    <figure className={`ui-figure ${className}`}>
      <Image src={src} alt={alt} ratio={ratio} />
      {caption && <figcaption className="ui-figure__caption">{caption}</figcaption>}
    </figure>
  );
}

Figure.propTypes = {
  src: PropTypes.string.isRequired,
  alt: PropTypes.string.isRequired,
  caption: PropTypes.node,
  ratio: PropTypes.string,
  className: PropTypes.string,
};
