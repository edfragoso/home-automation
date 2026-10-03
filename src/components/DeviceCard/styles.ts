import styled from "styled-components";

declare module "styled-components" {
  export interface DefaultTheme {
    colors: Record<string, string>;
    spacing: Record<string, string>;
    radius: Record<string, string>;
  }
}

interface StateProps {
  $isOn: boolean;
}

interface OnlineProps {
  $online: boolean;
}

export const Card = styled.div<StateProps>`
  width: 100%;
  padding: ${({ theme }) => theme.spacing.lg};

  background: ${({ theme }) => theme.colors.surface};

  border: 1px solid
    ${({ theme, $isOn }) =>
      $isOn ? theme.colors.primary : theme.colors.border};

  border-radius: ${({ theme }) => theme.radius.lg};

  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};

  transition:
    border-color 0.2s ease,
    transform 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    background: ${({ theme }) => theme.colors.surfaceHover};
  }
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const DeviceInfo = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
`;

export const DeviceIcon = styled.div`
  width: 48px;
  height: 48px;

  display: flex;
  align-items: center;
  justify-content: center;

  background: ${({ theme }) => theme.colors.background};

  border-radius: ${({ theme }) => theme.radius.md};

  font-size: 24px;
`;

export const DeviceName = styled.h3`
  margin: 0;

  font-size: 1rem;
  font-weight: 600;
`;

export const OnlineStatus = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;

  margin-top: 4px;

  color: ${({ theme }) => theme.colors.textSecondary};

  font-size: 0.8rem;
`;

export const StatusDot = styled.span<OnlineProps>`
  width: 8px;
  height: 8px;

  border-radius: 50%;

  background: ${({ theme, $online }) =>
    $online ? theme.colors.success : theme.colors.danger};
`;

export const State = styled.div<StateProps>`
  font-size: 1.5rem;
  font-weight: 700;

  color: ${({ theme, $isOn }) =>
    $isOn ? theme.colors.success : theme.colors.textSecondary};
`;

export const ActionButton = styled.button<StateProps>`
  width: 100%;
  padding: 12px 16px;

  border: none;
  border-radius: ${({ theme }) => theme.radius.md};

  background: ${({ theme, $isOn }) =>
    $isOn ? theme.colors.danger : theme.colors.primary};

  color: white;

  font-weight: 600;

  transition: opacity 0.2s ease;

  &:hover:not(:disabled) {
    opacity: 0.85;
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;
