import styled from "styled-components";
import { NavLink } from "react-router-dom";

import { Flex, Grid } from "components/styled";

import { styledCustomProps } from "services/styledCustomProps";
import { IsActiveType } from "types";

export const HeaderWrapper = styled("header")`
  padding-top: 30px;
  width: 100%;
  position: relative;
  z-index: 20;

  ul {
    list-style: none;
  }
`;

export const HeaderLogoWrapper = styled("div")`
  height: 70px;

  @media (max-width: 800px) {
    height: 89px;
    margin: 0 auto;
  }
`;

export const BurgerIconWrapper = styled("div")`
  height: 24px;
`;

export const HeaderNavItem = styled(Flex).withConfig(
  styledCustomProps
)<IsActiveType>(
  ({ isActive }) => `
  // font-size: 15px;
  padding: 9px 25px;
  border-radius: 40px;
  transition: 300ms ease;
  cursor: pointer;
	background-color: ${isActive ? "var(--orange-color)" : "transparent"};

  &:hover {
    background-color: var(--orange-color);
  }
`
);

export const HeaderChangeLanguageWrapper = styled("div").withConfig(
  styledCustomProps
)<IsActiveType>(
  ({ isActive }) => `
	position: relative;
	user-select: none;
	&:before {
		content: '';
		position: absolute;
		top: -10px;
		left: -16px;
		border-radius: 40px;
		background: var(--orange-color);
		opacity: ${isActive ? 1 : 0};
		pointer-events: ${isActive ? "all" : "none"};
		transition: 300ms ease;
		width: 60px;
		height: 156px;
		z-index: 10;
	}
`
);

export const HeaderChangeLanguageItems = styled(Grid).withConfig(
  styledCustomProps
)<IsActiveType>(
  ({ isActive }) => `
	position: absolute;
	z-index: 20;
	top: 45px;
	left: -2px;
	opacity: ${isActive ? 1 : 0};
	pointer-events: ${isActive ? "all" : "none"};
	transition: 300ms ease;
`
);

export const HeaderChangeLanguageItem = styled("button").withConfig(
  styledCustomProps
)<IsActiveType>(
  ({ isActive }) => `
	color: ${isActive ? "#000" : "rgba(0, 0, 0, 0.4)"};
	text-align: center;
	font-size: 15px;
	font-weight: 600;
	transition: 300ms ease;
	text-transform: capitalize;

	&:hover {
		color: #000;
	}

	@media (max-width: 1200px) {
		padding: 9px 25px;
		border-radius: 40px;
		border: 1px solid ${isActive ? "var(--orange-color)" : "#EAEAEA"};
		background: ${isActive ? "var(--orange-color)" : "#FFF"};

		&:hover {
		color: #000;
		background: var(--orange-color);
	  }
	}
`
);

export const HeaderChangeLanguageIconWrapper = styled("div")`
  height: 29px;
  flex-shrink: 0;
  cursor: pointer;
  position: relative;
  z-index: 20;
`;

export const HeaderBtn = styled(NavLink)`
  padding: 9px 25px;
  border-radius: 40px;
  font-size: 15px;
  cursor: pointer;
  border: 1px solid #000;
  transition: 300ms ease;
  background: transparent;

  &:hover {
    background-color: var(--orange-color);
    border: 1px solid var(--orange-color);
    color: #fff;
  }

  &:disabled {
    background-color: #acabab;
    border: 1px solid #acabab;
    cursor: default;
    color: #000;

    &:hover {
      background-color: #acabab;
      color: #000;
    }
  }
`;
