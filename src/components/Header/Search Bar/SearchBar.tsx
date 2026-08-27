import type {SearchBarProps} from "../../../interfaces/search-bar.interface";

import {SearchWrapper, SearchIcon, SearchInput} from "./SearchBar.styles";

const SearchBar = ({search, onSearchChange}: SearchBarProps) => {
    return (
        <SearchWrapper>
            <SearchIcon>⌕</SearchIcon>

            <SearchInput
                type="text"
                value={search}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="Search Bar"
            />
        </SearchWrapper>
    );
};

export default SearchBar;
