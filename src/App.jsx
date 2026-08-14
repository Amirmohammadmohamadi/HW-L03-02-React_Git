import styles from "./app.module.scss";
import { useState } from "react";
import { useEffect } from "react";
import { FaShoppingCart } from "react-icons/fa";
import CustomInput from "./components/CusomtInput";
import CustomSelect from "./components/CustomSelect";
import MeneuItme from "./components/MeneuItem";
import CustomButton from "./components/CustomButton";

const App = () => {
  const [products, setProducts] = useState([]);
  const [list, setList] = useState([]);
  const [btnVisible, setBtnVisible] = useState(false);
  const [inputsValue, setInputsValue] = useState({
    priceInput: "",
    searchInput: "",
  });
  const [categories, setCategories] = useState([]);
  const [selectValue, setSelectValue] = useState("all");
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const data = localStorage.getItem("data");

    if (data) {
      setProducts(JSON.parse(data));
      setList(JSON.parse(data));
      setCategories(["all", ...new Set(JSON.parse(data).map((item) => item.category))]);
    } else {
      fetch("https://fakestoreapi.com/products")
        .then((response) => response.json())
        .then((data) => {
          setProducts(data);
          setList(data);
          setCategories(["all", ...new Set(data.map((item) => item.category))]);
          localStorage.setItem("data", JSON.stringify(data));
        });
    }
  }, []);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("data"));
    const timeOut = setTimeout(() => {
      if (selectValue === "all") {
        setList(data);
      }
      if (!inputsValue.priceInput.length && data) {
        setList(data);
      }
      if (!inputsValue.searchInput.length && data) {
        setList(data);
      }
      if (inputsValue.priceInput.length) {
        const [min, max] = splitRange(inputsValue.priceInput);
        setList((prev) =>
          prev.filter((item) => {
            if (item.price > min && item.price < max) return item;
          })
        );
      }
      if (inputsValue.searchInput.length) {
        setList((prev) =>
          prev.filter((item) => {
            if (
              item.title
                .trim()
                .toLowerCase()
                .includes(inputsValue.searchInput.trim().toLowerCase())
            )
              return item;
          })
        );
      }
      if (selectValue !== "all") {
        setList((prev) => prev.filter((item) => item.category === selectValue));
      }
    }, 500);

    return () => {
      clearTimeout(timeOut);
    };
  }, [inputsValue.priceInput, inputsValue.searchInput, selectValue]);

  const handleClick = (input, tag) => {
    if (tag === "meneuItem") {
      setList(products.filter((item) => item.category === input));
      setBtnVisible(true);
    } else if (tag === "button") {
      setList(products);
      setBtnVisible(false);
    }
  };

  const handleChange = (e, tag) => {
    if (tag === "priceInput") {
      setInputsValue({ ...inputsValue, priceInput: e.target.value });
    } else if (tag === "searchInput") {
      setInputsValue({ ...inputsValue, searchInput: e.target.value });
    } else if (tag === "select") {
      setSelectValue(e.target.value);
    }
  };

  const increase = () => {
    setCartCount(cartCount + 1);
  };

  const decrease = () => {
    if (cartCount > 0) setCartCount(cartCount - 1);
  };

  const splitRange = (range) => {
    const splitedRange = range.trim().split("-").map(Number);
    return splitedRange;
  };

  return (
    <div className={styles.appWrapper}>
      <div className={styles.searchWrapper}>
        <CustomInput
          placeholder="search product here"
          value={inputsValue.searchInput}
          onChange={(e) => handleChange(e, "searchInput")}
        />
        <CustomInput
          placeholder="price range e.g; 50-150"
          value={inputsValue.priceInput}
          onChange={(e) => handleChange(e, "priceInput")}
        />
        <CustomSelect
          options={categories}
          description="choose category"
          value={selectValue}
          onCahnge={(e) => handleChange(e, "select")}
        />
      </div>
      <div className={styles.meneuWrapper}>
        {list?.map((item) => (
          <MeneuItme
            key={item.id}
            title={item.title}
            imgUrl={item.image}
            description={item.description}
            price={item.price}
            rate={item.rating.rate}
            onClick={() => handleClick(item.category, "meneuItem")}
            iconOnClick={{ increase, decrease }}
          />
        ))}
      </div>
      {btnVisible && (
        <CustomButton
          title={"show all >>"}
          onClick={() => handleClick("", "button")}
          style={"animate-bounce"}
        />
      )}
      <div className={`${styles.cart} animate-bounce`}>
        <FaShoppingCart size="30px" />
        <span className={styles.cartCount}>{cartCount}</span>
      </div>
    </div>
  );
};

export default App;
