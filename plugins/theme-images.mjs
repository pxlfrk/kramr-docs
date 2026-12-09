/**
 * Shows the screenshot that matches the reader's colour scheme (NFR-21).
 *
 * A page refers to the light image only, so it reads well anywhere else; the
 * site puts the dark one beside it and the stylesheet hides one of the two.
 * Runs before Astro collects the images, so both are optimised.
 *
 * The theme turns every paragraph that holds only images into a gallery
 * component. That works in MDX only; in a Markdown page it prints the
 * component's import as text, so a screenshot's paragraph gets a node type of
 * its own, which still renders as a paragraph.
 */
const LIGHT = /-hell\.webp$/;
const SCREENSHOT = /-(?:hell|dunkel|pdf)\.webp$/;

function withClass(node, className) {
  return { ...node, data: { ...node.data, hProperties: { className: [className] } } };
}

function walk(node) {
  if (!Array.isArray(node.children)) return;
  if (
    node.type === 'paragraph' &&
    node.children.some((child) => child.type === 'image' && SCREENSHOT.test(child.url))
  ) {
    node.type = 'screenshot';
    node.data = { ...node.data, hName: 'p' };
  }
  node.children = node.children.flatMap((child) => {
    walk(child);
    if (child.type !== 'image' || !LIGHT.test(child.url)) return [child];

    return [
      withClass(child, 'k-doc-img-light'),
      // No alternative text: a screen reader announces the image once.
      withClass(
        { ...child, url: child.url.replace(LIGHT, '-dunkel.webp'), alt: '' },
        'k-doc-img-dark',
      ),
    ];
  });
}

export default function themeImages() {
  return walk;
}
