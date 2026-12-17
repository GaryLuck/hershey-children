# Hershey Children's Website

## Goal
Create a static website that presents photographs of children and lets visitors switch an individual's view from childhood to adulthood.

## PDF Processing
- Use the supplied PDF as the source of the people, photographs, names, captions, and relationships shown on the site.
- Extract and verify the information exactly as it appears in the PDF; do not invent names or biographies.
- Pair each childhood and adult image using the PDF's identifying labels or page context.
- State any PDF information that cannot be confirmed.

## Page Requirements
- Display the children in a clear, accessible grid or gallery.
- Include the person's name and the source caption when available.
- Make every image or person card keyboard- and pointer-accessible.
- Clicking or pressing Enter/Space on a child opens or replaces that person's card with the adult image.
- Provide an obvious control to switch back to the child's image.
- Do not navigate to a separate page for each person.
- Support hover-free interactions on touch devices.

## Visual and Technical Requirements
- Use a responsive, mobile-first layout.
- Use semantic HTML, CSS, and lightweight JavaScript only; do not require a framework or server.
- Store extracted images and data locally in the project.
- Use descriptive alt text and maintain a visible keyboard focus indicator.
- Preserve aspect ratios and provide an appropriate loading strategy for images.
- Use sufficient text contrast and readable typography.
- The site must work by opening the static files in a browser or through a simple static-file server.

## Acceptance Criteria
- Every person represented in the PDF has a completed child/adult presentation entry.
- The childhood and adulthood views can be toggled for each person.
- All controls work with a mouse, touch, keyboard, and screen reader.
- The gallery layout has no horizontal overflow at common mobile, tablet, and desktop widths.
- Missing or ambiguous image pairs are clearly marked rather than silently guessed.
