import { useState } from 'react';
import PropTypes from 'prop-types';

const containerStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: 16,
};
const starsStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  cursor: 'pointer',
};

const textStyle = {
  lineHeight: `1px`,
  fontSize: 20,
};
export function StarRating({
  maxRating = 5,
  size = 48,
  color = '#000000',
  messages = [],
  defaultRating = 0,
  className='',
  onSetMovieRating = () => {},
}) {
  const [rating, setRating] = useState(defaultRating);
  const [tempRating, setTempRating] = useState(0);
  function handleRating(i) {
    setRating(i + 1);
    onSetMovieRating(i + 1);
  }
  return (
    <div style={containerStyle} className={className}>
      <div style={starsStyle}>
        {Array.from({ length: maxRating }, (_, i) => (
          <Star
            key={i}
            size={size}
            color={color}
            onHandleRating={() => handleRating(i)}
            onHoverIn={() => setTempRating(i + 1)}
            onHoverOut={() => setTempRating(0)}
            full={tempRating >= i + 1 || rating >= i + 1}
          />
        ))}
      </div>
      <p style={{color:color , fontSize:size}} >
        {messages.length === maxRating
          ? messages[tempRating ? tempRating - 1 : rating - 1]
          : tempRating || rating || ' '}
      </p>
    </div>
  );
}
StarRating.propTypes = {
  maxRating: PropTypes.number,
  size: PropTypes.number,
  color: PropTypes.string,
  messages: PropTypes.array,
  defaultRating: PropTypes.number,
  onSetMovieRating: PropTypes.func,
};

function Star({ full, onHandleRating, onHoverIn, onHoverOut, size, color }) {
  return full ? (
    <span
      role='button'
      onClick={onHandleRating}
      onMouseEnter={onHoverIn}
      onMouseLeave={onHoverOut}
    >
      <svg
        version='1.0'
        width={`${size}px`}
        height={`${size}px`}
        id='Layer_1'
        xmlns='http://www.w3.org/2000/svg'
        viewBox='0 0 64 64'
        enableBackground='new 0 0 64 64'
        fill={color}
      >
        <g id='SVGRepo_bgCarrier' strokeWidth='0'>
          <path
            fill={color}
            d='M31.998,2.478c0.279,0,0.463,0.509,0.463,0.509l8.806,18.759l20.729,3.167l-14.999,15.38l3.541,21.701 l-18.54-10.254l-18.54,10.254l3.541-21.701L2,24.912l20.729-3.167l8.798-18.743C31.527,3.002,31.719,2.478,31.998,2.478 M31.998,0 c-0.775,0-1.48,0.448-1.811,1.15l-8.815,18.778L1.698,22.935c-0.741,0.113-1.356,0.632-1.595,1.343 c-0.238,0.71-0.059,1.494,0.465,2.031l14.294,14.657L11.484,61.67c-0.124,0.756,0.195,1.517,0.822,1.957 c0.344,0.243,0.747,0.366,1.151,0.366c0.332,0,0.666-0.084,0.968-0.25l17.572-9.719l17.572,9.719 c0.302,0.166,0.636,0.25,0.968,0.25c0.404,0,0.808-0.123,1.151-0.366c0.627-0.44,0.946-1.201,0.822-1.957l-3.378-20.704 l14.294-14.657c0.523-0.537,0.703-1.321,0.465-2.031c-0.238-0.711-0.854-1.229-1.595-1.343l-19.674-3.006L33.809,1.15 C33.479,0.448,32.773,0,31.998,0L31.998,0z'
          />
        </g>

        <g
          id='SVGRepo_tracerCarrier'
          strokeLinecap='round'
          strokeLinejoin='round'
        />

        <g id='SVGRepo_iconCarrier'>
          <path
            fill={color}
            d='M31.998,2.478c0.279,0,0.463,0.509,0.463,0.509l8.806,18.759l20.729,3.167l-14.999,15.38l3.541,21.701 l-18.54-10.254l-18.54,10.254l3.541-21.701L2,24.912l20.729-3.167l8.798-18.743C31.527,3.002,31.719,2.478,31.998,2.478'
          />
        </g>
      </svg>
    </span>
  ) : (
    <span
      role='button'
      onClick={onHandleRating}
      onMouseEnter={onHoverIn}
      onMouseLeave={onHoverOut}
    >
      <svg
        version='1.0'
        width={`${size}px`}
        height={`${size}px`}
        id='Layer_1'
        xmlns='http://www.w3.org/2000/svg'
        viewBox='0 0 64 64'
        enableBackground='new 0 0 64 64'
        fill={color}
      >
        <g id='SVGRepo_bgCarrier' strokeWidth='0'>
          <path
            fill={color}
            d='M31.998,2.478c0.279,0,0.463,0.509,0.463,0.509l8.806,18.759l20.729,3.167l-14.999,15.38l3.541,21.701 l-18.54-10.254l-18.54,10.254l3.541-21.701L2,24.912l20.729-3.167l8.798-18.743C31.527,3.002,31.719,2.478,31.998,2.478 M31.998,0 c-0.775,0-1.48,0.448-1.811,1.15l-8.815,18.778L1.698,22.935c-0.741,0.113-1.356,0.632-1.595,1.343 c-0.238,0.71-0.059,1.494,0.465,2.031l14.294,14.657L11.484,61.67c-0.124,0.756,0.195,1.517,0.822,1.957 c0.344,0.243,0.747,0.366,1.151,0.366c0.332,0,0.666-0.084,0.968-0.25l17.572-9.719l17.572,9.719 c0.302,0.166,0.636,0.25,0.968,0.25c0.404,0,0.808-0.123,1.151-0.366c0.627-0.44,0.946-1.201,0.822-1.957l-3.378-20.704 l14.294-14.657c0.523-0.537,0.703-1.321,0.465-2.031c-0.238-0.711-0.854-1.229-1.595-1.343l-19.674-3.006L33.809,1.15 C33.479,0.448,32.773,0,31.998,0L31.998,0z'
          />
        </g>

        <g
          id='SVGRepo_tracerCarrier'
          strokeLinecap='round'
          strokeLinejoin='round'
        />

        <g id='SVGRepo_iconCarrier'>
          <path
            fill='white'
            d='M31.998,2.478c0.279,0,0.463,0.509,0.463,0.509l8.806,18.759l20.729,3.167l-14.999,15.38l3.541,21.701 l-18.54-10.254l-18.54,10.254l3.541-21.701L2,24.912l20.729-3.167l8.798-18.743C31.527,3.002,31.719,2.478,31.998,2.478'
          />
        </g>
      </svg>
    </span>
  );
}

export function Test() {
  const [movieRating, setMovieRating] = useState(0);
  return (
    <>
      <StarRating maxRating={8} onSetMovieRating={setMovieRating} />
      <p>movies rated {movieRating} stars</p>
    </>
  );
}
