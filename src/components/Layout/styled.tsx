import styled from "styled-components";

import { Flex } from "components/styled";

export const Wrapper = styled(Flex)`
  min-height: 100vh;
  position: relative;
  background-color: #FFF;
  overflow-x: hidden;

  main {
    flex: 1;
    width: 100%;
  }
`;
