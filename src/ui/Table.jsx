import { Children, cloneElement, createContext, useContext } from "react";
import styled from "styled-components";

const StyledTable = styled.div`
  border: 1px solid var(--color-grey-200);

  font-size: 1.4rem;
  background-color: var(--color-grey-0);
  border-radius: 7px;
  overflow: hidden;

  @media (max-width: 900px) {
    border: none;
    background-color: transparent;
    overflow: visible;
  }
`;

const CommonRow = styled.div`
  display: grid;
  grid-template-columns: ${(props) => props.columns};
  column-gap: 2.4rem;
  align-items: center;
  transition: none;
`;

const StyledHeader = styled(CommonRow)`
  padding: 1.6rem 2.4rem;

  background-color: var(--color-grey-50);
  border-bottom: 1px solid var(--color-grey-100);
  text-transform: uppercase;
  letter-spacing: 0.4px;
  font-weight: 600;
  color: var(--color-grey-600);

  @media (max-width: 900px) {
    display: none;
  }
`;

const StyledRow = styled(CommonRow)`
  padding: 1.2rem 2.4rem;

  &:not(:last-child) {
    border-bottom: 1px solid var(--color-grey-100);
  }

  @media (max-width: 900px) {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 1rem;
    padding: 1.6rem;
    border: 1px solid var(--color-grey-200);
    border-radius: var(--border-radius-md);
    background-color: var(--color-grey-0);

    & > * {
      display: block;
      min-width: 0;
      text-align: left;
    }

    & > *[data-label]:not([data-label=""])::before {
      content: attr(data-label);
      display: block;
      margin-bottom: 0.3rem;
      font-size: 1.1rem;
      font-weight: 600;
      letter-spacing: 0.4px;
      text-transform: uppercase;
      color: var(--color-grey-500);
    }

    & > img {
      width: 100%;
      max-width: 14rem;
      height: auto;
      aspect-ratio: 3 / 2;
      object-fit: cover;
      transform: none !important;
      border-radius: var(--border-radius-sm);
    }
  }
`;

const StyledBody = styled.section`
  margin: 0.4rem 0;

  @media (max-width: 900px) {
    display: flex;
    flex-direction: column;
    gap: 1.2rem;
    margin: 0;
  }
`;

const Footer = styled.footer`
  background-color: var(--color-grey-50);
  display: flex;
  justify-content: center;
  padding: 1.2rem;

  /* This will hide the footer when it contains no child elements. Possible thanks to the parent selector :has 🎉 */
  &:not(:has(*)) {
    display: none;
  }

  @media (max-width: 900px) {
    background-color: transparent;
    padding: 0;
  }
`;

const Empty = styled.p`
  font-size: 1.6rem;
  font-weight: 500;
  text-align: center;
  margin: 2.4rem;
`;

const TableContext = createContext();

function Table({ columns, children }) {
  const kids = Children.toArray(children);
  const headerElement = kids.find((kid) => kid.type === Header);

  const labels = headerElement
    ? Children.toArray(headerElement.props.children).map((cell) => {
        const content = cell?.props?.children;
        return typeof content === "string" || typeof content === "number"
          ? String(content)
          : "";
      })
    : [];

  return (
    <TableContext.Provider value={{ columns, labels }}>
      <StyledTable role="table">{children}</StyledTable>
    </TableContext.Provider>
  );
}

function Header({ children }) {
  const { columns } = useContext(TableContext);
  return (
    <StyledHeader role="row" columns={columns} as="header">
      {children}
    </StyledHeader>
  );
}
function Row({ children }) {
  const { columns, labels } = useContext(TableContext);
  return (
    <StyledRow role="row" columns={columns}>
      {Children.map(children, (child, i) =>
        child && typeof child === "object"
          ? cloneElement(child, { "data-label": labels[i] ?? "" })
          : child
      )}
    </StyledRow>
  );
}

function Body({ data, render }) {
  if (!data.length) return <Empty>No data to show at the moment</Empty>;

  return <StyledBody>{data.map(render)}</StyledBody>;
}

Table.Header = Header;
Table.Body = Body;
Table.Row = Row;
Table.Footer = Footer;

export default Table;
