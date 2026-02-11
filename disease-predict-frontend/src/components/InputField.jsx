import "../styles/form.css";
function InputField({ label, value, onChange }) {
  return (
    <div style={{ marginBottom: "10px" }}>
      <label>{label}</label><br />
      <input
        type="number"
        value={value}
        onChange={onChange}
        required
      />
    </div>
  );
}

export default InputField;
