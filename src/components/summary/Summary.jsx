import { Product } from "./Product";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";
import {
  SummaryWrapper,
  ProductList,
  CouponArea,
  Overview,
  Total,
  TotalCost,
} from "./Summary.styles";
import iphoneImg from "../../assets/resources/Gold.png";
import appleWatchImg from "../../assets/resources/Apple-watch.png";
import iMacImg from "../../assets/resources/iMac.png";

export const Summary = () => {
  const products = [
    { name: "iPhone 12 Pro", color: "Golden", price: 999, image: iphoneImg },
    { name: "Apple Watch", color: "Blue", price: 399, image: appleWatchImg },
    { name: "iMac", color: "Green", price: 1199, image: iMacImg },
  ];
  return (
    <SummaryWrapper>
      <ProductList>
        {products.map((product) => (
          <Product key={product.name} product={product} />
        ))}
      </ProductList>
      <CouponArea>
        <Input id="coupon" placeholder="enter coupon code" bgColor="#FFFFFF" />
        <Button buttonText="apply coupon" />
      </CouponArea>
      <Overview>
        <p>sub total</p>
        <span>$2597.00</span>
        <p>tax</p>
        <span>$623.28</span>
        <Total>total</Total>
        <TotalCost>$3220.28</TotalCost>
      </Overview>
    </SummaryWrapper>
  );
};
