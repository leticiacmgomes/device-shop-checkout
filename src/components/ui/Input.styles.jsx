import { styled } from "styled-components";

export const InputWrapper = styled.div`
  grid-area: ${({ $gridarea }) => $gridarea};
  display: grid;
  gap: 1rem;

  & label {
    text-transform: capitalize;
    color: #394150;
    font-weight: 600;
  }

  & input {
    padding: 1rem 0.5rem;
    font-size: 0.8rem;
    font-weight: 500;
    border: solid 1px #d2d5da;
    border-radius: 0.5rem;
    background-color: ${({ $bgColor }) => $bgColor};
    cursor: pointer;

    &::placeholder {
      text-transform: capitalize;
    }
  }
`;
