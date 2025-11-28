import useWindowStore from "#store/window";

const WindowControls = ({ target }) => {
  
  const { closeWindow } = useWindowStore();

  const handleClose = () => {
    closeWindow(target); 
  };

  return (
    <div id="window-controls" >
      <div className="close" onClick={handleClose} />
      <div className="minimize" />
      <div className="maximize" />
    </div>
  );
};

export default WindowControls; 
