import { useEffect, useState } from 'react';

import styled from '@emotion/styled';
import { faTimes } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { AnimatePresence, motion } from 'framer-motion';
import { useTheme } from 'next-themes';

import {
  CONTENT_WIDTH_MAX,
  CONTENT_WIDTH_MIN,
  FONT_SIZE_MAX,
  FONT_SIZE_MIN,
  useSettings,
} from './SettingsContext';

const Backdrop = styled(motion.div)`
  position: fixed;
  inset: 0;
  background: var(--color-overlay);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  z-index: 100;
`;

const Panel = styled(motion.aside)`
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(320px, 100%);
  background: var(--color-bg);
  border-left: 1px solid var(--color-border);
  box-shadow: var(--shadow-float);
  z-index: 101;
  padding: var(--space-5);
  overflow-y: auto;
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: var(--space-4);
  margin-bottom: var(--space-5);
  border-bottom: 1px solid var(--color-border);
`;

const Title = styled.h2`
  font-size: var(--text-md);
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--color-heading);
  margin: 0;
`;

const CloseButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: 1px solid var(--color-border);
  border-radius: 50%;
  background: transparent;
  color: var(--color-text-muted);
  cursor: pointer;
  padding: 0;
  user-select: none;
  transition: background-color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out),
    color var(--duration-fast) var(--ease-out),
    transform var(--duration-fast) var(--ease-out);

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: var(--color-heading);
      background-color: var(--color-surface-hover);
      border-color: var(--color-border-strong);
    }
  }

  &:active {
    transform: scale(0.95);
  }
`;

const Field = styled.div`
  margin-bottom: var(--space-5);
`;

const Label = styled.label`
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: var(--text-sm);
  color: var(--color-text);
  margin-bottom: var(--space-3);
`;

const Value = styled.span`
  color: var(--color-text-muted);
  font-variant-numeric: tabular-nums;
`;

const Range = styled.input`
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: 2px;
  background: var(--color-border-strong);
  border-radius: var(--radius-pill);
  outline: none;
  cursor: pointer;

  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: var(--color-accent);
    border: 2px solid var(--color-bg);
    box-shadow: 0 0 0 1px var(--color-accent);
    cursor: pointer;
    transition: transform var(--duration-fast) var(--ease-out);
  }

  &::-moz-range-thumb {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: var(--color-accent);
    border: 2px solid var(--color-bg);
    box-shadow: 0 0 0 1px var(--color-accent);
    cursor: pointer;
    transition: transform var(--duration-fast) var(--ease-out);
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover::-webkit-slider-thumb {
      transform: scale(1.12);
    }
    &:hover::-moz-range-thumb {
      transform: scale(1.12);
    }
  }
`;

const SwitchLabel = styled.label`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  font-size: var(--text-sm);
  color: var(--color-text);
  cursor: pointer;
  user-select: none;
`;

const SwitchInput = styled.input`
  -webkit-appearance: none;
  appearance: none;
  position: relative;
  width: 36px;
  height: 20px;
  margin: 0;
  border-radius: var(--radius-pill);
  border: 1px solid var(--color-border-strong);
  background: var(--color-surface);
  cursor: pointer;
  flex-shrink: 0;
  transition: background-color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out);

  &::before {
    content: '';
    position: absolute;
    top: 2px;
    left: 2px;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: var(--color-text-muted);
    transition: transform var(--duration-fast) var(--ease-out),
      background-color var(--duration-fast) var(--ease-out);
  }

  &:checked {
    background: var(--color-accent);
    border-color: var(--color-accent);
  }

  &:checked::before {
    transform: translateX(16px);
    background: var(--color-on-accent);
  }
`;

const ResetButton = styled.button`
  width: 100%;
  padding: 9px 12px;
  margin-top: var(--space-2);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  background: var(--color-surface);
  color: var(--color-text-muted);
  cursor: pointer;
  font-family: inherit;
  font-size: var(--text-sm);
  user-select: none;
  transition: background-color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out),
    color var(--duration-fast) var(--ease-out),
    transform var(--duration-fast) var(--ease-out);

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      color: var(--color-heading);
      background-color: var(--color-surface-hover);
      border-color: var(--color-border-strong);
    }
  }

  &:active {
    transform: scale(0.98);
  }
`;

export const SettingsSidebar = () => {
  const {
    settings,
    isOpen,
    closeSidebar,
    setFontSize,
    setFadeIn,
    setContentWidth,
    setLinkPreviews,
    resetSettings,
  } = useSettings();

  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeSidebar();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, closeSidebar]);

  const isDark = mounted && resolvedTheme === 'dark';

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <Backdrop
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={closeSidebar}
          />
          <Panel
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{
              type: 'tween',
              duration: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            role="dialog"
            aria-label="Display settings"
          >
            <Header>
              <Title>Settings</Title>
              <CloseButton
                type="button"
                onClick={closeSidebar}
                aria-label="Close settings"
              >
                <FontAwesomeIcon icon={faTimes} size="sm" />
              </CloseButton>
            </Header>

            <Field>
              <Label htmlFor="settings-font-size">
                <span>Text size</span>
                <Value>{settings.fontSize}px</Value>
              </Label>
              <Range
                id="settings-font-size"
                type="range"
                min={FONT_SIZE_MIN}
                max={FONT_SIZE_MAX}
                step={1}
                value={settings.fontSize}
                onChange={(event) => setFontSize(Number(event.target.value))}
              />
            </Field>

            <Field>
              <Label htmlFor="settings-content-width">
                <span>Page width</span>
                <Value>
                  {settings.contentWidth === CONTENT_WIDTH_MAX
                    ? '100%'
                    : `${settings.contentWidth}px`}
                </Value>
              </Label>
              <Range
                id="settings-content-width"
                type="range"
                min={CONTENT_WIDTH_MIN}
                max={CONTENT_WIDTH_MAX}
                step={10}
                value={settings.contentWidth}
                onChange={(event) =>
                  setContentWidth(Number(event.target.value))
                }
              />
            </Field>

            <Field>
              <SwitchLabel htmlFor="settings-fade-in">
                <span>Fade-in animation</span>
                <SwitchInput
                  id="settings-fade-in"
                  type="checkbox"
                  checked={settings.fadeIn}
                  onChange={(event) => setFadeIn(event.target.checked)}
                />
              </SwitchLabel>
            </Field>

            <Field>
              <SwitchLabel htmlFor="settings-link-previews">
                <span>Link previews</span>
                <SwitchInput
                  id="settings-link-previews"
                  type="checkbox"
                  checked={settings.linkPreviews}
                  onChange={(event) => setLinkPreviews(event.target.checked)}
                />
              </SwitchLabel>
            </Field>

            <Field>
              <SwitchLabel htmlFor="settings-dark-mode">
                <span>Dark mode</span>
                <SwitchInput
                  id="settings-dark-mode"
                  type="checkbox"
                  checked={isDark}
                  onChange={(event) =>
                    setTheme(event.target.checked ? 'dark' : 'light')
                  }
                />
              </SwitchLabel>
            </Field>

            <ResetButton type="button" onClick={resetSettings}>
              Reset to defaults
            </ResetButton>
          </Panel>
        </>
      )}
    </AnimatePresence>
  );
};
