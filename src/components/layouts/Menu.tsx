import styled from "@emotion/styled";
import _ from "lodash";
import { Link, useLocation } from "react-router-dom";

import { IconMenu2 } from "@/assets/icons";
import { columnBoxStyles, normalBoxStyles } from "@/styles/modules";
import { type MenuList } from "@/types";
import { useEffect } from "react";
import { useToggles } from "@/hooks";
import { IconChevronDown } from "@/assets/icons";
export default function Menu({ menuList }: { menuList: MenuList }) {
  const location = useLocation();
  const {
    states: isOpen,
    handleToggles: handleIsOpen,
    setStates,
  } = useToggles({});

  useEffect(() => {
    setStates({
      [`/${location.pathname.split("/")[1]}`]: true,
    });
    // url 변경시에만 열림 처리
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);
  return (
    <StyledMenu>
      {_.map(menuList, (item, index) => (
        <div key={`${item.category}-${index}`}>
          <StyledCategory>
            {_.map(item.menu, (menuItem) => {
              const isSelected = menuItem.subMenu
                ? false
                : location.pathname === menuItem.route ||
                  (menuItem.route !== "/" &&
                    location.pathname.startsWith(menuItem.route + "/"));

              return (
                <StyledMenuItem isSelected={isSelected} key={menuItem.route}>
                  {menuItem.subMenu && menuItem.subMenu.length > 0 ? (
                    <div>
                      <p onClick={() => handleIsOpen(menuItem.route)}>
                        {menuItem.icon ? (
                          <menuItem.icon />
                        ) : (
                          <StyledArrowIcon
                            isOpen={isOpen[menuItem.route]}
                            width={"2rem"}
                            height={"2rem"}
                          />
                        )}
                        {menuItem.title}
                      </p>
                      {
                        <StyledSubMenuContainer isOpen={isOpen[menuItem.route]}>
                          {menuItem.subMenu.map((subMenuItem) => {
                            const isSelected =
                              location.pathname === subMenuItem.route ||
                              (subMenuItem.route !== "/" &&
                                location.pathname.startsWith(
                                  subMenuItem.route + "/"
                                ));
                            return (
                              <StyledSubMenuItem
                                isSelected={isSelected}
                                key={subMenuItem.route}
                              >
                                <Link
                                  to={subMenuItem.route}
                                  key={subMenuItem.route}
                                >
                                  {subMenuItem.title}
                                </Link>
                              </StyledSubMenuItem>
                            );
                          })}
                        </StyledSubMenuContainer>
                      }
                    </div>
                  ) : (
                    <Link key={menuItem.route} to={menuItem.route}>
                      {menuItem.icon ? (
                        <menuItem.icon />
                      ) : (
                        <IconMenu2 size={20} />
                      )}
                      {menuItem.title}
                    </Link>
                  )}
                </StyledMenuItem>
              );
            })}
          </StyledCategory>
          <StyledHr />
        </div>
      ))}
    </StyledMenu>
  );
}
const StyledArrowIcon = styled(IconChevronDown, {
  shouldForwardProp: (prop) => prop !== "isOpen",
})<{ isOpen: boolean }>`
  transform: ${(props) => (props.isOpen ? "rotate(0deg)" : "rotate(-90deg)")};
  transition: transform 0.2s ease;
`;
const StyledSubMenuContainer = styled.div<{ isOpen: boolean }>`
  ${columnBoxStyles};
  width: calc(100% - 1rem);
  background-color: ${(props) => props.theme.colors.neutrals200};
  border-radius: 0.8rem;
  gap: 0.8rem;
  padding: ${(props) => (props.isOpen ? "1rem 0.8rem" : "0px")};
  transition:
    max-height 0.3s ease,
    opacity 0.2s ease;
  max-height: ${(props) => (props.isOpen ? "20rem" : "0px")};
  opacity: ${(props) => (props.isOpen ? 1 : 0)};
  overflow: hidden;
`;
const StyledMenu = styled.div`
  ${columnBoxStyles};
  justify-content: flex-start;
  width: 20rem;
  position: fixed;
  left: 0;
  z-index: 100;
  height: 100%;
  padding: 1.2rem 1.2rem 1.2rem 1.6rem;
  row-gap: 0.8rem;
  background-color: ${(props) => props.theme.colors.white};
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);

  // 드래그 안되도록
  user-select: none;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  -webkit-touch-callout: none;
  -webkit-user-drag: none;
  -khtml-user-drag: none;
  -moz-user-drag: none;
  -o-user-drag: none;

  svg {
    stroke: ${(props) => props.theme.colors.neutrals800};
    stroke-width: 0.1rem;
  }
`;
const StyledMenuItem = styled.div<{ isSelected: boolean }>`
  ${normalBoxStyles};
  padding: 0.4rem 0;
  gap: 0.8rem;
  > a,
  > div > p {
    ${normalBoxStyles};
    width: 100%;
    gap: 0.8rem;
    height: 4rem;
    padding: 0 1.1rem 0 1.2rem;
    border-radius: 0.8rem;
    color: ${(props) => props.theme.colors.neutrals800};
    background-color: ${(props) =>
      props.isSelected
        ? props.theme.colors.neutrals100
        : props.theme.colors.white};
    text-decoration: unset;
    font-size: 1.4rem;
    font-weight: 500;
    cursor: pointer;
    &:hover {
      background-color: ${(props) => props.theme.colors.neutralsOp01};
    }
    &:active {
      background-color: ${(props) => props.theme.colors.neutralsOp02};
    }
  }
  > div {
    ${columnBoxStyles};
    align-items: flex-end;
    width: 100%;
    gap: 0.4rem;
  }
`;

const StyledSubMenuItem = styled.div<{ isSelected: boolean }>`
  ${normalBoxStyles};
  width: 100%;
  padding: 0.4rem 0;
  gap: 0.8rem;
  background-color: ${(props) =>
    props.isSelected ? props.theme.colors.white : "transparent"};
  border-radius: 0.4rem;
  > a {
    ${normalBoxStyles};
    width: 100%;
    gap: 0.8rem;
    height: 2rem;
    padding: 0 1.1rem 0 1.2rem;
    font-size: 1.3rem;
    font-weight: 500;
    color: ${(props) => props.theme.colors.neutrals800};
    text-decoration: unset;
    font-weight: ${(props) => (props.isSelected ? 500 : 400)};
  }
  &:hover {
    background-color: ${(props) => props.theme.colors.white};
  }
`;

const StyledCategory = styled.div`
  padding: 1.2rem 0;
`;

const StyledHr = styled.hr`
  width: 100%;
  height: 0.1rem;
  background-color: ${(props) => props.theme.colors.neutrals100};
  border: unset;
  margin: 0.8rem 0;
`;
