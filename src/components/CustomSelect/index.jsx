import styles from "./customSelect.module.scss";

const CustomSelect = ({ options, description, onCahnge, value }) => {
  return (
    <select className={styles.select} value={value} onChange={onCahnge}>
      <option disabled>{description}</option>
      {options?.map((item) => (
        <option key={item}>{item}</option>
      ))}
    </select>
  );
};

export default CustomSelect;
