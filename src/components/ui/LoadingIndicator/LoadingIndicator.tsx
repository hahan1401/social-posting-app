import './styles.css';

const LoadingIndicator = () => {
  return (
    <div className='absolute inset-0 z-10 flex items-center justify-center overflow-hidden rounded-sm bg-black opacity-80'>
      <div className='lds-roller'>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
      </div>
    </div>
  );
};

export default LoadingIndicator;
