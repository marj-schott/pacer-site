# Timeline Project - Data-Driven Configuration

This timeline visualization is now powered by an external JSON data file, making it easy to add, update, or modify timeline events without touching the HTML or JavaScript code.

## Files Structure

- **index.html** - Main HTML file with timeline structure and JavaScript rendering logic
- **scales.html** - Scale navigation with editable placeholder text and illustrations
- **timeline-data.json** - External data file containing all timeline events (editable)

The Scales page starts on Unit. Select a scale to show its corresponding text and bottom image; edit the matching panel in `scales.html` to replace its placeholders.

The deployed standalone pages and timeline data are copied in `public/`; keep those copies in sync with edits here. Their shared navigation is defined in `public/site-navigation.js` and `public/site-navigation.css`.

## Timeline Data Format

The `timeline-data.json` file contains a JSON object with an `events` array. Each event has the following structure:

```json
{
  "events": [
    {
      "title": "Event Title",
      "description": "Optional description of the event",
      "startDate": "2017",
      "endDate": "2018",
      "photo": "placeholder",
      "partners": "Partner Name(s)"
    }
  ]
}
```

## Field Definitions

### Required Fields:
- **title** (string) - The main title/heading for the event. This will be displayed prominently in the bubble.
- **startDate** (string/number) - The year when the event starts. Must be a valid year between 2017-2028.
- **endDate** (string/number) - The year when the event ends. Must be a valid year between 2017-2028, and must be greater than startDate.

### Optional Fields:
- **description** (string or null) - Additional details about the event. If provided, appears as smaller text below the title.
- **photo** (string or null) - Set to `"placeholder"` to display a photo placeholder SVG in the bubble, or `null` for no photo.
- **partners** (string or null) - Organization or people involved with this event. Displays as "Partners: [value]" in the bubble.

## How to Add a New Event

1. Open `timeline-data.json` in your text editor
2. Add a new object to the `events` array:

```json
{
  "title": "New Research Initiative",
  "description": "Description of what happened",
  "startDate": "2027",
  "endDate": "2028",
  "photo": null,
  "partners": "Partner Organization"
}
```

3. Save the file
4. Refresh the web page - the new event will automatically appear on the timeline

## Event Placement Rules

- Events are automatically placed alternately above and below the timeline based on their order in the JSON file:
  - Even indices (0, 2, 4, ...) → placed above the timeline
  - Odd indices (1, 3, 5, ...) → placed below the timeline

- Events with the same start/end dates will have their bubbles resized to fit side-by-side
- Connector lines automatically route around other bubbles and bars to avoid crossing

## Color Scheme

Events cycle through 12 color themes:
1. Teal
2. Orange
3. Blue
4. Purple
5. Rose
6. Slate
7. Indigo
8. Emerald
9. Cyan
10. Coral
11. Violet
12. Amber

After 12 events, the colors repeat from the beginning.

## Example Events

### Minimal Event (title, dates only):
```json
{
  "title": "Infrastructure Upgrade",
  "description": null,
  "startDate": "2027",
  "endDate": "2028",
  "photo": null,
  "partners": null
}
```

### Full-Featured Event (all fields):
```json
{
  "title": "Research Collaboration",
  "description": "Joint effort with industry partners on grid modernization",
  "startDate": "2024",
  "endDate": "2025",
  "photo": "placeholder",
  "partners": "NREL, University of Colorado, Local Utilities"
}
```

## Important Notes

- **Date Validation**: Start dates must be less than end dates. The timeline covers 2017-2028.
- **JSON Syntax**: Ensure the JSON is properly formatted (commas, quotes, brackets). Use a JSON validator if unsure.
- **Photo Placeholders**: Currently, only the placeholder SVG is supported. The photo field accepts "placeholder" or null.
- **Text Length**: Long titles and descriptions will be wrapped within the bubble. Very long text may require the bubble to expand.
- **Responsive Design**: The timeline automatically adjusts bubble widths when multiple events share the same date range.

## Editing Tips

1. Use a text editor with JSON syntax highlighting (VS Code, Sublime, etc.)
2. Keep a backup of the original `timeline-data.json` before making bulk changes
3. Test changes by refreshing the browser immediately after saving
4. Use the browser console (F12) to see any error messages if data fails to load

## Technical Details

The JavaScript in `index.html`:
- Fetches `timeline-data.json` on page load
- Parses the JSON and creates DOM elements dynamically
- Applies color classes based on event index
- Calculates positions and bubble sizes
- Draws connector lines using A* pathfinding algorithm
- Updates on window resize

No page refresh is needed if you're editing just the event data - simply update the JSON file and reload the page in your browser.
