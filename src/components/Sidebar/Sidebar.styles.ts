import styled from "styled-components";

export const SidebarWrapper = styled.aside`
  width: 203px;
  min-width: 203px;
  min-height: calc(100vh - 90px);

  padding: 24px 16px;

  background: #15161d;
  border-right: 1px solid #2a2c36;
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

  border-radius: 8px;

  color: #c8cad2;
  text-decoration: none;

  font-size: 16px;
  font-weight: 500;

  transition:
    background-color 0.2s ease,
    color 0.2s ease;

  &:hover {
    background: #22242d;
    color: #ffffff;
  }

  &.active {
    background: #22242d;
    color: #ffffff;
  }
`;

export const Icon = styled.span`
  width: 20px;

  display: flex;
  align-items: center;
  justify-content: center;

  font-size: 20px;
`;
