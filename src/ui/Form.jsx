import styled, { css } from "styled-components";

const Form = styled.form`
  ${(props) =>
    props.type === "regular" &&
    css`
      padding: 2.4rem 4rem;

      @media (max-width: 640px) {
        padding: 2rem 1.6rem;
      }

      /* Box */
      background-color: var(--color-grey-0);
      border: 1px solid var(--color-grey-100);
      border-radius: var(--border-radius-md);
    `}

  ${(props) =>
    props.type === "modal" &&
    css`
      width: 80rem;
      max-width: 100%;
      max-height: 80vh;
      overflow-y: auto;

      @media (max-width: 640px) {
        width: 100%;
      }
    `}
    
  ${(props) => props.type !== "modal" && "overflow: hidden;"}
  font-size: 1.4rem;
`;

Form.defaultProps = {
  type: "regular",
};

export default Form;
