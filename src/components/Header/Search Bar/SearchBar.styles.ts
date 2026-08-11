import styled from "styled-components";

export const SearchWrapper = styled.div`
  width: 100%;
  height: 64px;

  display: flex;
  align-items: center;

  padding: 0 24px;

  background-color: #23242d;
  border: 1px solid #30313c;
  border-radius: 10px;

  box-sizing: border-box;
`;

export const SearchIcon = styled.span`
  margin-right: 16px;

  color: #a5a6b0;
  font-size: 24px;
`;

export const SearchInput = styled.input`
  width: 100%;

  border: none;
  outline: none;

  background: transparent;

  color: #f5f5f7;
  font-size: 20px;

  &::placeholder {
    color: #a5a6b0;
  }
`;
