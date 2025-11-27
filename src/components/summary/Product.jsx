import { ProductWrapper, Illustration, Name, Color, Price, Quantity, CloseIcon } from './Product.styles'
import closeIcon from '../../assets/resources/close-icon.svg'

export const Product = ({product}) => {
    const {name, color, price, image } = product
  return (
    <ProductWrapper>
        <Illustration $src={image} />
        <Name>{name}</Name>
        <Price>${price.toFixed(2)}</Price>
        <Color>{color}</Color>
        <Quantity>x 1</Quantity>
        <CloseIcon src={closeIcon} alt="image de um X" />
    </ProductWrapper>
  )
}
