import styles from "./customButton.module.scss";

const CustomButton = ({ title, onClick, style }) => {
  return (
    <button className={`${style} ${styles.button}`} onClick={onClick}>
      {title}
    </button>
  );
};

export default CustomButton;
