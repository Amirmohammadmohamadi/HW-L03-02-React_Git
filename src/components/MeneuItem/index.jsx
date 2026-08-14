import styles from "./meneuItem.module.scss";
import { FaStar } from "react-icons/fa6";
import { BsCartPlusFill, BsCartDashFill } from "react-icons/bs";

const MeneuItme = ({
  title,
  description,
  imgUrl,
  price,
  rate,
  onClick,
  iconOnClick,
}) => {
  return (
    <div className={styles.meneuItemWrapper} onClick={onClick}>
      <h3 className={styles.title}>{title}</h3>
      <img className={styles.image} src={imgUrl} />
      <div className={styles.description}>
        <p>{description}</p>
        <div className={styles.cartWrapper}>
          <BsCartDashFill
            size={"25px"}
            onClick={(e) => {
              e.stopPropagation();
              iconOnClick.decrease();
            }}
          />
          <BsCartPlusFill
            size={"25px"}
            onClick={(e) => {
              e.stopPropagation();
              iconOnClick.increase();
            }}
          />
        </div>
      </div>
      <div className={styles.content}>
        <p className={styles.rating}>
          <FaStar fill="orange" />
          {rate}
        </p>
        <p className={styles.price}>{`${price}$`}</p>
      </div>
    </div>
  );
};

export default MeneuItme;
