import { styled } from "styled-components";
import bgImage from "./assets/resources/background-image.png";
export const AppWrapper = styled.div`
  font-family: "Inter", sans-serif;
  width: 100vw;
  min-height: 100vh;
  padding: 2rem 1rem;
  background-color: #f3f4f6;
  background-image: url(${bgImage});
  background-repeat: no-repeat;
  background-size: 100% 10rem;
  background-position: left top;
  display: grid;
  gap: 1.5rem;

  @media (min-width: 1024px) {
    grid-template: repeat(2, auto) / repeat(2, auto);
    row-gap: 3rem;
    column-gap: 0;
    padding: 2rem 5rem;
    background-size: 100% 15rem;
  }
`;
