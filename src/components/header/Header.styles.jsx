import { styled } from "styled-components";

export const HeaderWrapper = styled.header`
    display:  flex;
    gap: 1.5rem;
    justify-content: center;
    align-items: center;
    grid-area: 1 / 1 / 1 / -1;
`;

export const Title = styled.h1`
    text-transform: capitalize;
    font-size: 1.5rem;
    font-weight: 700;
    color: #FFFFFF;
`;

export const Counter = styled.span`
    text-transform: uppercase;
    font-size: 1rem;
    font-weight: 500;
    color: #FFFFFF;
    background-color: #1D1D1F;
    padding: 0.5rem 0.8rem;
    border-radius: 1rem;
`;