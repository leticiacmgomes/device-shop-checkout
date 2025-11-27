import { styled } from "styled-components";

export const SummaryWrapper = styled.div`
  background-color: #e5e7eb;
  padding: 1rem 2rem ;
  border-radius: 1rem 1rem 0 0;
  display: grid;
  gap: 1.5rem;

  @media (min-width: 1024px) {
    border-radius: 1rem 0 0 1rem;
    padding: 2rem 3rem;
  }
`;

export const ProductList = styled.ul`
  display: grid;
  gap: 2rem;
  padding-bottom: 2rem;
  border-bottom: solid 2px #d2d5da;
`;

export const CouponArea = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const Overview = styled.div`
  font-size: 1rem;
  display: grid;
  grid-template-columns: repeat(2, auto);
  justify-content: space-between;
  row-gap: 0.8rem;
  color: #394150;
  font-weight: 700;
  text-transform: capitalize;
`;

export const Total = styled.p`
  color: #1d1d1f;
`;

export const TotalCost = styled.span`
  color: #1d1d1f;
`;
