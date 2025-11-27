import { Input } from "../ui/Input";
import { Button } from "../ui/Button";
import { FormWrapper, Subtitle, SelectWrapper } from "./Form.styles";

export const Form = () => {
  const inputs = [
    {
      id: "name",
      labelText: "first & last name",
      placeholder: "enter your first & last name",
      type: "text",
      gridarea: "name",
    },
    {
      id: "email",
      labelText: "email address",
      placeholder: "enter email address",
      type: "email",
      gridarea: "email",
    },
    {
      id: "postal",
      labelText: "postal code",
      placeholder: "00270",
      type: "number",
      gridarea: "postal",
    },
  ];

  const countries = ["Brazil", "Finland", "United States", "Italy"];
  return (
    <FormWrapper>
      <Subtitle>contact information</Subtitle>
      {inputs.map(({ id, labelText, placeholder, type, gridarea }) => (
        <Input
          key={id}
          id={id}
          labelText={labelText}
          placeholder={placeholder}
          type={type}
          gridarea={gridarea}
          bgColor="#F3F4F6"
        />
      ))}
      <SelectWrapper>
        <label htmlFor="country">Country</label>
        <select name="country" id="country">
          <option value="first">select your country</option>
          {countries.map((country) => (
            <option value={country}>{country}</option>
          ))}
        </select>
      </SelectWrapper>
      <Button buttonText="continue" />
    </FormWrapper>
  );
};
