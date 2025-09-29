
import '../../../assets/css/select.css'
const Select = ({size,checked,onChange}) => {
  return (
    <div >
      <div className="switch-wrapper-sleep-awake">
        <div className="check" style={{ "--size": size }}>
          <input checked={checked} onChange={onChange} id="switch-sleep-awake" type="checkbox" />
          <label htmlFor="switch-sleep-awake"></label>
        </div>
      </div>
    </div>
  );
};
export default Select;
