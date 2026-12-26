import styled from "styled-components";
import { HiBars3 } from "react-icons/hi2";
import HeaderMenu from "./HeaderMenu";
import UserAvatar from "../features/authentication/UserAvatar";

const StyledHeader = styled.header`
  background-color: var(--color-grey-0);
  padding: 1.2rem 4.8rem;
  border-bottom: 1px solid var(--color-grey-100);

  grid-column: 2;
  grid-row: 1;

  display: flex;
  gap: 2.4rem;
  align-items: center;
  justify-content: flex-end;

  @media (max-width: 900px) {
    grid-column: 1;
    grid-row: 1;
    position: sticky;
    top: 0;
    z-index: 700;
    padding: 1rem 1.6rem;
    gap: 1.2rem;
    justify-content: space-between;
  }
`;

const NavToggle = styled.button`
  display: none;
  align-items: center;
  justify-content: center;
  width: 4.4rem;
  height: 4.4rem;
  border: none;
  background: none;
  border-radius: var(--border-radius-sm);
  color: var(--color-grey-700);

  & svg {
    width: 2.6rem;
    height: 2.6rem;
  }

  &:hover {
    background-color: var(--color-grey-100);
  }

  @media (max-width: 900px) {
    display: flex;
  }
`;

const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 2.4rem;

  @media (max-width: 900px) {
    gap: 1.2rem;
  }
`;

function Header({ onToggleNav }) {
  return (
    <StyledHeader>
      <NavToggle onClick={onToggleNav} aria-label="Toggle menu">
        <HiBars3 />
      </NavToggle>
      <Right>
        <UserAvatar />
        <HeaderMenu />
      </Right>
    </StyledHeader>
  );
}

export default Header;
