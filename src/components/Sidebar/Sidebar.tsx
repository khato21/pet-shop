import {NavLink} from "react-router-dom";

import {
    SidebarWrapper,
    Navigation,
    NavigationLink,
    Icon,
} from "./Sidebar.styles";

const Sidebar = () => {
    return (
        <SidebarWrapper>
            <Navigation>
                <NavigationLink as={NavLink} to="/animals">
                    <Icon>⌂</Icon>
                    <span>Animals</span>
                </NavigationLink>

                <NavigationLink as={NavLink} to="/categories">
                    <Icon>♧</Icon>
                    <span>Categories</span>
                </NavigationLink>

                <NavigationLink as={NavLink} to="/animals-with-categories">
                    <Icon>♧</Icon>
                    <span
                        style={{
                            flex: 1,
                            minWidth: 0,
                            textAlign: "left",
                        }}
                    >
            Animals With Categories
          </span>
                </NavigationLink>
            </Navigation>
        </SidebarWrapper>
    );
};

export default Sidebar;
