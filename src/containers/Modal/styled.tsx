import styled from "styled-components";

import { Flex } from "components/styled";

export const Overlay = styled(Flex)`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  z-index: 1000;

  @media (max-width: 800px) {
    padding-top: 100px;
  }
`;

export const ModalWrapper = styled(Flex)`
  background-color: #fff;
  border-radius: 8px;
  padding: 70px 20px 20px;
  max-width: 500px;
  min-height: 200px;
  width: 100%;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  position: relative;
  font-size: 18px;
  margin: 0 auto;
`;

export const CloseModal = styled("button")`
  position: absolute;
  top: 10px;
  right: 10px;
  cursor: pointer;
  color: #948D99;
  transition: 300ms ease;

  &:hover {
    color: #000;
  }
`;

export const DrinkItemModalDescription = styled("p")`
  @media (max-width: 800px) {
    font-size: 14px;
  }
`;
