import { styled } from "styled-components";

export const ProductWrapper = styled.li`
  display: grid;
  grid-template: repeat(3, auto) / repeat(3, auto);
  grid-auto-flow: row;
  column-gap: 0.8rem;
`;

export const Illustration = styled.div`
  width: 7rem;
  height: 7rem;
  background-color: #f3f4f6;
  background-image: url(${({ $src }) => $src});
  background-repeat: no-repeat;
  background-position: center;
  border-radius: 1rem;
  border: solid 1px #d2d5da;
  grid-area: 1 / 1 / -1 / 1;
`;

export const Name = styled.span`
  font-weight: 600;
  color: #1d1d1f;
`;

export const Color = styled.span`
  color: #394150;
`;

export const Price = styled.span`
  font-weight: 600;
  color: #1d1d1f;
  justify-self: end;
`;

export const Quantity = styled.span`
  color: #394150;
  text-transform: uppercase;
  grid-area: 3 / 2;
  align-self: end;
`;

export const CloseIcon = styled.img`
  grid-area: 3 / 3;
  align-self: end;
  justify-self: end;
`;
