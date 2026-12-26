import styled from "styled-components";
import Logo from "./Logo";
import MainNav from "./MainNav";
import Uploader from "../data/Uploader";

const StyledSidebar = styled.aside`
  background-color: var(--color-grey-0);
  padding: 3.2rem 2.4rem;
  border-right: 1px solid var(--color-grey-100);

  grid-column: 1;
  grid-row: 1 / -1;
  display: flex;
  flex-direction: column;
  gap: 3.2rem;

  @media (max-width: 900px) {
    position: fixed;
    top: 0;
    left: 0;
    bottom: 0;
    z-index: 900;
    width: 26rem;
    max-width: 82vw;
    overflow-y: auto;
    border-right: none;
    box-shadow: 0 0 3.2rem rgba(0, 0, 0, 0.25);
    transform: translateX(${(props) => (props.$open ? "0" : "-105%")});
    transition: transform 0.3s ease;
  }
`;

function Sidebar({ open, onClose }) {
  return (
    <StyledSidebar $open={open}>
      <Logo />
      <MainNav onNavigate={onClose} />
      <Uploader />
    </StyledSidebar>
  );
}

export default Sidebar;
