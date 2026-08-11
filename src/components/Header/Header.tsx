import type { SearchBarProps } from "../../interfaces/search-bar.interface";

import {
  HeaderWrapper,
  SidebarHeader,
  Logo,
  LogoIcon,
  SearchSection,
} from "./Header.styles";

import SearchBar from "./Search Bar/SearchBar";

const Header = ({ search, onSearchChange }: SearchBarProps) => {
  return (
    <HeaderWrapper>
      <SidebarHeader>
        <Logo>
          <LogoIcon />
          <span>SkillWill</span>
        </Logo>
      </SidebarHeader>

      <SearchSection>
        <SearchBar search={search} onSearchChange={onSearchChange} />
      </SearchSection>
    </HeaderWrapper>
  );
};

export default Header;
