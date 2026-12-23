import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import {
  computeFittedRect,
  computeFlipTransform,
  isRectInViewport,
  PhotoGallery,
  PhotoLightboxProvider,
  StoryImage,
} from 'Base/components/StoryMedia';

describe('zoomGeometry', () => {
  it('computes viewport-fitted dimensions preserving aspect ratio', () => {
    const single = computeFittedRect(1400, 1050, 1440, 900, 'single');
    expect(single).toEqual({ width: 1056, height: 792 });

    const galleryDesktop = computeFittedRect(1050, 1400, 1280, 900, 'gallery');
    expect(galleryDesktop).toEqual({ width: 540, height: 720 });

    const galleryMobile = computeFittedRect(1400, 1050, 375, 812, 'gallery');
    expect(galleryMobile).toEqual({ width: 345, height: 259 });

    expect(computeFittedRect(0, 100, 1280, 900, 'single')).toBeNull();
  });

  it('computes inverse FLIP transform with zero crop inset for uncropped images', () => {
    const flip = computeFlipTransform(
      { left: 100, top: 200, width: 480, height: 640 },
      { left: 370, top: 90, width: 540, height: 720 },
      8,
      8,
    );

    expect(flip).not.toBeNull();
    expect(flip!.transform).toBe('translate3d(-300px, 70px, 0) scale(0.8889)');
    expect(flip!.clipPath).toBe('inset(0px 0px 0px 0px round 9px)');
    expect(flip!.settledClipPath).toBe('inset(0px 0px 0px 0px round 8px)');
  });

  it('computes cover scale and symmetric clip-path inset for cropped gallery tiles', () => {
    const flip = computeFlipTransform(
      { left: 100, top: 200, width: 300, height: 300 },
      { left: 370, top: 90, width: 540, height: 720 },
      8,
      8,
    );

    expect(flip).not.toBeNull();
    expect(flip!.transform).toBe(
      'translate3d(-390px, -100px, 0) scale(0.5556)',
    );
    expect(flip!.clipPath).toBe('inset(90px 0px 90px 0px round 14.4px)');
    expect(flip!.settledClipPath).toBe('inset(0px 0px 0px 0px round 8px)');
  });

  it('returns null when either rect has zero dimensions', () => {
    expect(
      computeFlipTransform(
        { left: 0, top: 0, width: 0, height: 0 },
        { left: 0, top: 0, width: 400, height: 300 },
      ),
    ).toBeNull();
  });

  it('detects whether a rect intersects the visible viewport', () => {
    expect(
      isRectInViewport(
        { left: 10, top: 20, width: 200, height: 150 },
        1280,
        900,
      ),
    ).toBe(true);
    expect(
      isRectInViewport(
        { left: 10, top: -300, width: 200, height: 150 },
        1280,
        900,
      ),
    ).toBe(false);
    expect(
      isRectInViewport(
        { left: 10, top: 950, width: 200, height: 150 },
        1280,
        900,
      ),
    ).toBe(false);
  });
});

describe('PhotoLightboxProvider', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    Object.defineProperty(window, 'scrollY', {
      value: 0,
      writable: true,
      configurable: true,
    });
  });

  it('opens pure Medium single-image zoom on standard MDX images and dismisses on click, Escape, and scroll', () => {
    render(
      <PhotoLightboxProvider>
        <p>
          <img src="/taking-a-break/nihon-1.jpg" alt="Shrine street" />
        </p>
        <a href="https://example.com" onClick={(e) => e.preventDefault()}>
          <img src="/linked.png" alt="Linked image" />
        </a>
        <img src="/opted-out.png" alt="Static image" data-no-zoom="true" />
      </PhotoLightboxProvider>,
    );

    const zoomableImg = screen.getByAltText('Shrine street');
    const linkedImg = screen.getByAltText('Linked image');
    const optedOutImg = screen.getByAltText('Static image');

    expect(zoomableImg).toHaveAttribute('data-zoomable-image', 'true');
    expect(zoomableImg).toHaveAttribute('tabindex', '0');
    expect(linkedImg).not.toHaveAttribute('data-zoomable-image');
    expect(optedOutImg).not.toHaveAttribute('data-zoomable-image');

    // Linked and opted-out images do not open zoom
    fireEvent.click(linkedImg);
    fireEvent.click(optedOutImg);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    // Clicking the eligible image opens pure Medium single-image dialog without gallery chrome
    fireEvent.click(zoomableImg);
    const dialog = screen.getByRole('dialog', { name: 'Zoomed image' });
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveClass('story-lightbox--single');
    expect(dialog.querySelector('.story-lightbox-counter')).toBeNull();
    expect(
      screen.queryByRole('button', { name: 'Next photo' }),
    ).not.toBeInTheDocument();

    // Clicking zoomed image closes it
    fireEvent.click(dialog.querySelector('img')!);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    // Keyboard Enter opens zoom and Escape closes it
    fireEvent.keyDown(zoomableImg, { key: 'Enter' });
    expect(
      screen.getByRole('dialog', { name: 'Zoomed image' }),
    ).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    // Scroll beyond threshold dismisses zoom
    fireEvent.click(zoomableImg);
    expect(
      screen.getByRole('dialog', { name: 'Zoomed image' }),
    ).toBeInTheDocument();
    Object.defineProperty(window, 'scrollY', {
      value: 100,
      writable: true,
      configurable: true,
    });
    fireEvent.scroll(window);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('preserves gallery controls for StoryImage and PhotoGallery', () => {
    render(
      <PhotoLightboxProvider>
        <StoryImage src="/stories-in-japan/001.webp" alt="Plane window" />
        <PhotoGallery
          images={[
            { src: '/stories-in-japan/008.webp', alt: 'Universal Studios' },
            { src: '/stories-in-japan/009.webp', alt: 'Osaka street' },
          ]}
        />
      </PhotoLightboxProvider>,
    );

    fireEvent.click(
      screen.getByRole('button', { name: 'View photo: Plane window' }),
    );
    const dialog = screen.getByRole('dialog', { name: 'Photo viewer' });
    expect(dialog).toHaveClass('story-lightbox--gallery');
    expect(dialog.querySelector('.story-lightbox-counter')).toHaveTextContent(
      '1 / 3',
    );

    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(dialog.querySelector('.story-lightbox-counter')).toHaveTextContent(
      '2 / 3',
    );

    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    expect(dialog.querySelector('.story-lightbox-counter')).toHaveTextContent(
      '1 / 3',
    );

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('respects prefers-reduced-motion by opening directly without FLIP delay', () => {
    vi.spyOn(window, 'matchMedia').mockImplementation(
      (query) =>
        ({
          matches: query === '(prefers-reduced-motion: reduce)',
          media: query,
          onchange: null,
          addListener: () => {},
          removeListener: () => {},
          addEventListener: () => {},
          removeEventListener: () => {},
          dispatchEvent: () => false,
        } as MediaQueryList),
    );

    render(
      <PhotoLightboxProvider>
        <img src="/diagram.png" alt="Architecture diagram" />
      </PhotoLightboxProvider>,
    );

    fireEvent.click(screen.getByAltText('Architecture diagram'));
    const dialog = screen.getByRole('dialog', { name: 'Zoomed image' });
    expect(dialog).toHaveClass('is-open');

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
