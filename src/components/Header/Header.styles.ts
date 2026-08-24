import styled from "styled-components";

export const HeaderWrapper = styled.header`
  width: 100%;
  height: 90px;

  display: flex;
  align-items: center;

  background: #ffffff;
  color: #252525;

  box-sizing: border-box;
`;

export const SidebarHeader = styled.div`
  width: 230px;
  min-width: 230px;

  height: 100%;

  display: flex;
  align-items: center;

  padding: 0 24px;

  border-right: 1px solid #e6e6e6;

  box-sizing: border-box;
`;

export const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;

  color: #252525;

  font-size: 20px;
  font-weight: 600;
  white-space: nowrap;
`;

export const LogoIcon = styled.span`
  width: 40px;
  height: 40px;

  display: flex;
  align-items: center;
  justify-content: center;

  flex-shrink: 0;

  border-radius: 50%;

  background: transparent;

  svg {
    width: 22px;
    height: 22px;

    fill: #eaa955;
  }
`;

export const SearchSection = styled.div`
  flex: 1;

  display: flex;
  align-items: center;

  padding: 0 32px;

  background: #ffffff;

  box-sizing: border-box;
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

  background: #ffffff;
  border: 1px solid #dedede;

  box-sizing: border-box;
`;

export const SearchIcon = styled.span`
  font-size: 24px;
  color: #777777;
`;

export const SearchInput = styled.input`
  flex: 1;

  border: none;
  outline: none;

  background: transparent;
  color: #252525;

  font-size: 16px;

  &::placeholder {
    color: #8d8d8d;
  }
`;
