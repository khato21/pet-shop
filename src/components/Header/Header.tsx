import type {SearchBarProps} from "../../interfaces/search-bar.interface";

import {
    HeaderWrapper,
    SidebarHeader,
    Logo,
    LogoIcon,
    SearchSection,
} from "./Header.styles";

import SearchBar from "./Search Bar/SearchBar";

const Header = ({search, onSearchChange}: SearchBarProps) => {
    return (
        <HeaderWrapper>
            <SidebarHeader>
                <Logo>
                    <LogoIcon>
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path
                                d="M7.5 10.5C5.84 10.5 4.5 9.16 4.5 7.5S5.84 4.5 7.5 4.5s3 1.34 3 3-1.34 3-3 3Zm9 0c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3ZM4.75 16.25C3.23 16.25 2 15.02 2 13.5s1.23-2.75 2.75-2.75S7.5 11.98 7.5 13.5s-1.23 2.75-2.75 2.75Zm14.5 0c-1.52 0-2.75-1.23-2.75-2.75s1.23-2.75 2.75-2.75S22 11.98 22 13.5s-1.23 2.75-2.75 2.75ZM12 21c-2.76 0-5-1.79-5-4 0-1.88 1.51-3.5 3.54-3.91.47-.1.97-.1 1.46 0 2.03.41 3.54 2.03 3.54 3.91 0 2.21-2.24 4-5 4Z"/>
                        </svg>
                    </LogoIcon>

                    <span>PET SHOP</span>
                </Logo>
            </SidebarHeader>

            <SearchSection>
                <SearchBar search={search} onSearchChange={onSearchChange}/>
            </SearchSection>
        </HeaderWrapper>
    );
};

export default Header;
