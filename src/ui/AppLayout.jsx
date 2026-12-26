import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";
import styled from "styled-components";

const StyledAppLayout = styled.div`
  display: grid;
  grid-template-columns: 26rem 1fr;
  grid-template-rows: auto 1fr;
  height: 100vh;

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto minmax(0, 1fr);
    height: auto;
    min-height: 100vh;
    min-height: 100dvh;
  }
`;

const Main = styled.main`
  background-color: var(--color-grey-50);
  padding: 4rem 4.8rem 6.4rem;
  overflow: scroll;

  grid-column: 2;
  grid-row: 2;

  @media (max-width: 900px) {
    grid-column: 1;
    grid-row: 2;
    padding: 2.4rem 1.6rem 5.6rem;
    overflow: visible;
    min-width: 0;
  }
`;

const Container = styled.div`
  max-width: 120rem;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 3.2rem;

  @media (max-width: 900px) {
    gap: 2.4rem;
  }
`;

const Overlay = styled.button`
  display: none;
  border: none;
  padding: 0;

  @media (max-width: 900px) {
    display: ${(props) => (props.$open ? "block" : "none")};
    position: fixed;
    inset: 0;
    z-index: 800;
    background-color: rgba(17, 24, 39, 0.5);
  }
`;

function AppLayout() {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <StyledAppLayout>
      <Header
        navOpen={navOpen}
        onToggleNav={() => setNavOpen((open) => !open)}
      />
      <Sidebar open={navOpen} onClose={() => setNavOpen(false)} />
      <Overlay
        $open={navOpen}
        onClick={() => setNavOpen(false)}
        aria-label="Close menu"
        tabIndex={-1}
      />
      <Main>
        <Container>
          <Outlet />
        </Container>
      </Main>
    </StyledAppLayout>
  );
}

export default AppLayout;
