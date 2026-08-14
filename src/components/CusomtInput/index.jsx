import styles from "./customInput.module.scss";

const CustomInput = ({ type = "text", placeholder, value, onChange }) => {
  return (
    <input
      type={type}
      className={styles.input}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
    />
  );
};

export default CustomInput;
