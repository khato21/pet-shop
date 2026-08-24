import styled from "styled-components";

export const SidebarWrapper = styled.aside`
  width: 230px;
  min-width: 230px;
  min-height: calc(100vh - 90px);

  padding: 24px 16px;

  background: #ffffff;
  border-right: 1px solid #e6e6e6;

  box-sizing: border-box;
`;

export const Navigation = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const NavigationLink = styled.a`
  display: flex;
  align-items: center;
  gap: 12px;

  width: 100%;

  padding: 12px 16px;

  border: 1px solid transparent;
  border-radius: 8px;

  color: #3f3f3f;
  text-decoration: none;

  font-size: 16px;
  font-weight: 500;

  box-sizing: border-box;

  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease;

  &:hover {
    background: transparent;
    border-color: #e5e0d8;
    color: #252525;
  }

  &.active {
    background: #e5e0d8;
    color: #252525;
  }

  &:nth-child(3) {
    white-space: normal;
  }
`;

export const Icon = styled.span`
  width: 20px;

  display: flex;
  align-items: center;
  justify-content: center;

  font-size: 20px;

  color: inherit;
`;
