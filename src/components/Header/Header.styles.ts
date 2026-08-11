import styled from "styled-components";

export const HeaderWrapper = styled.header`
  width: 100%;
  height: 90px;

  display: flex;
  align-items: center;

  background: #15161d;
  color: #f5f5f7;

  border-bottom: 1px solid #2a2c36;
`;

export const SidebarHeader = styled.div`
  width: 203px;
  min-width: 203px;

  height: 100%;

  display: flex;
  align-items: center;

  padding: 0 24px;

  border-right: 1px solid #2a2c36;
`;

export const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;

  font-size: 20px;
  font-weight: 600;
`;

export const LogoIcon = styled.span`
  width: 32px;
  height: 32px;

  display: block;

  border-radius: 50%;

  background: #33404a;
`;

export const SearchSection = styled.div`
  flex: 1;

  display: flex;
  align-items: center;

  padding: 0 32px;
`;

export const SearchBar = styled.div`
  width: 100%;
  max-width: 600px;
  height: 44px;

  display: flex;
  align-items: center;
  gap: 10px;

  padding: 0 16px;

  border-radius: 8px;

  background: #22242d;
  border: 1px solid #30323d;
`;

export const SearchIcon = styled.span`
  font-size: 24px;
  color: #a8abb5;
`;

export const SearchInput = styled.input`
  flex: 1;

  border: none;
  outline: none;

  background: transparent;
  color: #f5f5f7;

  font-size: 16px;

  &::placeholder {
    color: #8d909b;
  }
`;
