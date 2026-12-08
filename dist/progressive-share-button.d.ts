declare module "progressive-share-button" {
    /**
     * A zero-dependency web component that wraps the
     * [Web Share API](https://w3c.github.io/web-share/). It renders a share button
     * with an icon matched to the visitor's OS (iOS/Mac, Android or Windows), and
     * renders nothing in browsers without Web Share support.
     *
     * @example Register the element and use it
     * ```ts
     * import { ProgressiveShareButton } from '@johnfmorton/progressive-share-button'
     *
     * ProgressiveShareButton()
     * // <progressive-share-button url="https://example.com"></progressive-share-button>
     * ```
     *
     * @module
     */
    /**
     * Event dispatched as `progressive-share-success` after the user completes a
     * share. It bubbles and crosses shadow DOM boundaries.
     */
    export interface ProgressiveShareSuccessEvent extends Event {
        /** The data that was passed to `navigator.share()` (`url`, `text`, `title`). */
        detail: any;
    }
    /**
     * Event dispatched as `progressive-share-fail` when `navigator.share()`
     * rejects, for example when the user dismisses the share sheet. It bubbles
     * and crosses shadow DOM boundaries.
     */
    export interface ProgressiveShareFailEvent extends Event {
        /** The error `navigator.share()` rejected with. */
        detail: any;
    }
    /**
     * The custom element class behind `<progressive-share-button>`.
     *
     * Use it directly to register the element under a different tag name;
     * otherwise call {@link ProgressiveShareButton}.
     *
     * Attributes: `url`, `text`, `title`, `smart-share`, `icon-size`, `os`,
     * `label` and `debug`.
     *
     * @example Register under a custom tag name
     * ```ts
     * import { ProgressiveShareButtonClass } from '@johnfmorton/progressive-share-button'
     *
     * customElements.define('my-share-button', ProgressiveShareButtonClass)
     * ```
     */
    class ProgressiveShareButtonClass extends HTMLElement {
        /**
         * Returns the icon size as a CSS length, from the `icon-size` attribute.
         * A bare number is treated as pixels; the default is `24px`.
         */
        iconSize: () => string;
        /**
         * Returns the `os` attribute used to force a specific icon (`ios`,
         * `android`, `windows`), or `null` to detect the OS automatically.
         */
        osOverride: () => string | null;
        private boundShare;
        /** Builds the shadow DOM and attaches the click handler when Web Share is supported. */
        constructor();
        /** Removes the click handler when the element leaves the DOM. */
        disconnectedCallback(): void;
        /**
         * Opens the native share sheet with the element's `url`, `text` and
         * `title`, falling back to the current page URL when none are set.
         * Dispatches `progressive-share-success` or `progressive-share-fail`.
         * With `debug` set, logs the data instead of sharing.
         */
        share(): void;
    }
    /**
     * Registers the `<progressive-share-button>` custom element. Safe to call more
     * than once; later calls do nothing.
     *
     * @example
     * ```ts
     * import { ProgressiveShareButton } from '@johnfmorton/progressive-share-button'
     *
     * ProgressiveShareButton()
     * ```
     *
     * @returns Always `true`.
     */
    const ProgressiveShareButton: () => boolean;
    export { ProgressiveShareButton, ProgressiveShareButtonClass };
}
