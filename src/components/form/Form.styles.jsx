import { styled } from "styled-components";

export const FormWrapper = styled.form`
background-color: #ffffff;
  padding: 1rem 2rem;
  display: grid;
  row-gap: 2rem;
  column-gap: 0.8rem;
  grid-template-rows: repeat(5, auto);
  grid-template-columns: repeat(2, auto);
  grid-template-areas:
    "subtitle subtitle"
    "name name"
    "email email"
    "select postal"
    "button button";
  @media (min-width: 1024px) {
    border-radius: 0 1rem 1rem 0;
    padding: 2rem 3rem;
  }
`;

export const Subtitle = styled.h2`
  color: #1d1d1f;
  font-weight: 600;
  text-transform: capitalize;
  grid-area: subtitle;
`;

export const SelectWrapper = styled.div`
  display: grid;

  & label {
    text-transform: capitalize;
    color: #394150;
    font-weight: 600;
  }

  & select {
    padding: 0.5rem 0;
    font-size: 0.8rem;
    font-weight: 500;
    border: solid 1px #d2d5da;
    border-radius: 0.5rem;
    background-color: #f3f4f6;
    text-transform: capitalize;
    cursor: pointer;
  }
`;
