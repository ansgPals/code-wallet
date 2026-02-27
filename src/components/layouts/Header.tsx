import styled from "@emotion/styled";
import { Link, useNavigate } from "react-router-dom";

import { IconBell, IconMenu2 } from "@/assets/icons";
import Avartor from "@/components/commons/Avartor";
import Button from "@/components/commons/Button";
import ThemeToggle from "@/components/commons/ThemeToggle";
import HeaderModal from "@/components/parts/HeaderModal";
import { useToggle } from "@/hooks";
import { useAuthStore } from "@/store/authStore";
import { useThemeStore } from "@/store/themeStore";
import {
  columnBoxStyles,
  normalBoxStyles,
  spaceBetweenBoxStyles,
} from "@/styles/modules";
import { IconMYLogo } from "@/assets/icons/custom";
import type { ThemeMode } from "@/types";
import { LOGIN_URL, MAIN_URL } from "@/constants";
import dayjs from "dayjs";

interface headerProps {
  onToggle?: () => void;
}
export default function Header(props: headerProps) {
  const { onToggle } = props;
  const { mode } = useThemeStore();
  const { isLoggedIn, logout, user } = useAuthStore();
  const [isOpen, handleToggle] = useToggle(false);
  const navigate = useNavigate();

  // TODO: dev서버에서만 버전정보 표시필요!
  const versionInfo = {
    commitHash: __GIT_COMMIT_HASH__,
    branch: __GIT_BRANCH__,
    commitDate: __GIT_COMMIT_DATE__,
    buildDate: __BUILD_DATE__,
    commitMessage: __GIT_COMMIT_MESSAGE__,
  };

  const handleLogout = () => {
    logout();
    navigate(LOGIN_URL);
  };

  return (
    <StyledHeader>
      <div>
        <Link to={MAIN_URL}>
          <StyledLogo mode={mode} />
        </Link>
        <StyledToggleBtn onClick={onToggle}>
          <IconMenu2 size={20} />
        </StyledToggleBtn>
      </div>

      <div>
        <ThemeToggle mode={mode} /> <StyledIconBell size={20} />
        {isLoggedIn && (
          <Avartor
            name={user?.name || ""}
            size="small"
            handleClick={handleToggle}
          />
        )}
      </div>
      {isOpen && (
        <HeaderModal handleToggle={handleToggle} isOpen={isOpen}>
          <Button
            onClick={() => {
              handleLogout();
              handleToggle();
            }}
            size="small"
            width={"10rem"}
            variant="outlined"
            color="neutrals"
          >
            Logout
          </Button>
          <Button
            onClick={() => {
              handleToggle();
            }}
            size="small"
            width={"10rem"}
            variant="outlined"
            color="neutrals"
          >
            프로필 설정
          </Button>
          <StyledVersionInfo>
            <p>
              <label>commitHash</label>
              <span>{versionInfo.commitHash}</span>
            </p>
            <p>
              <label>branch</label>
              <span>{versionInfo.branch}</span>
            </p>
            <p>
              <label>commitDate</label>
              <span>
                {dayjs(versionInfo.commitDate).format("MM/DD HH시mm분")}
              </span>
            </p>
            <p>
              <label>buildDate</label>
              <span>
                {dayjs(versionInfo.buildDate).format("MM/DD HH시mm분")}
              </span>
            </p>
            <p>
              <label>commitMessage</label>
              <span>{versionInfo.commitMessage}</span>
            </p>
          </StyledVersionInfo>
        </HeaderModal>
      )}
    </StyledHeader>
  );
}
const StyledIconBell = styled(IconBell)`
  stroke: ${(props) => props.theme.colors.neutrals800};
  stroke-width: 0.15rem;
`;
const StyledVersionInfo = styled.div`
  ${columnBoxStyles};
  gap: 0.8rem;
  font-size: 1.2rem;
  color: ${(props) => props.theme.colors.neutrals500};
  > p {
    ${columnBoxStyles};
    width: 100%;
    > label {
      font-size: 1.2rem;
      color: ${(props) => props.theme.colors.neutrals500};
    }
    > span {
      max-width: 10rem;
      word-break: break-all;
      font-size: 1.2rem;
      font-weight: 500;
      color: ${(props) => props.theme.colors.neutrals900};
    }
  }
`;
const StyledHeader = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  max-width: 100%;
  z-index: 200;
  min-height: 5.6rem;
  padding: 0 0.4rem 0 3rem;

  background-color: ${(props) => props.theme.colors.white};
  border-bottom: 0.1rem solid ${(props) => props.theme.colors.neutrals300};
  ${spaceBetweenBoxStyles};

  > img {
    height: 2.8rem;
    object-fit: contain;
  }
  > div {
    padding: 0 1.6rem 0 0;
    ${normalBoxStyles};
    gap: 1rem;
    > p {
      font-size: 1.3rem;
      font-weight: 700;
      color: ${(props) => props.theme.colors.neutrals700};
    }
  }
`;

const StyledLogo = styled(IconMYLogo)<{ mode: ThemeMode }>`
  width: 11.2rem;
  height: 2.8rem;
  > path {
    &:last-of-type,
    &:nth-of-type(2) {
      fill: ${(props) => (props.mode === "light" ? "#252E3F" : "#ffffff")};
    }
  }
`;

const StyledToggleBtn = styled.button`
  svg {
    stroke: ${(props) => props.theme.colors.neutrals800};
  }
`;
