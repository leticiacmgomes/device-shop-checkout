import { InputWrapper } from "./Input.styles";

export const Input = ({ id, labelText, type, placeholder, gridarea, bgColor }) => {
  return (
    <InputWrapper $bgColor={bgColor} $gridarea={gridarea}>
      <label htmlFor={id}>{labelText}</label>
      <input id={id} type={type} placeholder={placeholder} />
    </InputWrapper>
  );
};
