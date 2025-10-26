# Design Guidelines: Brain-Signal Simulator Dashboard

## Design Approach

**Selected System:** Material Design with scientific dashboard influences

**Justification:** This is a technical research demonstration requiring clear data visualization, precise controls, and professional presentation. The design draws from neuroscience software dashboards (NeuroSky, OpenBCI) and scientific visualization tools, prioritizing functionality and data clarity while maintaining visual polish.

**Key Principles:**
- Data-first hierarchy: Signal visualization and graphs are primary focus
- Clinical precision: Clean, unambiguous interface elements
- Real-time feedback: Immediate visual response to input changes
- Professional credibility: Technical aesthetic suitable for academic presentation

## Typography

**Primary Font:** "Inter" or "Roboto" via Google Fonts CDN
- Headings: 600 weight, font-size: 1.5rem (24px) for section titles, 1.125rem (18px) for subsections
- Body: 400 weight, font-size: 0.875rem (14px) for labels and descriptions
- Data/Metrics: 500 weight, font-size: 1rem (16px) for numerical displays
- Monospace Font: "Roboto Mono" for signal values and technical readouts

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, and 12
- Component padding: p-4 or p-6
- Section gaps: gap-6 or gap-8
- Margins between major sections: mb-8 or mb-12
- Input/control spacing: space-y-4

**Grid Structure:**
```
Desktop Layout (3-column):
- Left Panel (25%): Control Center - sliders, keyboard inputs, signal value display
- Center Panel (50%): p5.js Canvas - interactive visualization with multiple reactive objects
- Right Panel (25%): Real-time Graph - Chart.js signal history

Mobile/Tablet: Stack vertically in order - Controls → Canvas → Graph
```

**Container Specifications:**
- Full viewport height application: h-screen with overflow handling
- Maximum width: max-w-screen-xl mx-auto
- Panel borders/dividers between sections for clear segmentation

## Component Library

### Core UI Elements

**Control Panel Components:**
1. **Range Sliders:**
   - Track height: h-2
   - Thumb size: 20px diameter
   - Labels above sliders with current value display in monospace font
   - Spacing between controls: space-y-6

2. **Signal Value Display:**
   - Large numeric readout: text-4xl with monospace font
   - Label "Current Focus Level" above
   - Contained in bordered card with p-6

3. **Keyboard Instructions Card:**
   - Compact table layout
   - Two columns: Key | Action
   - Border around entire section
   - Subtle icon indicators (↑/↓ arrows)

4. **Status Indicators:**
   - Small badge showing "ACTIVE" or signal status
   - Positioned in top-right of control panel

### Visualization Canvas

**p5.js Container:**
- Aspect ratio: 4:3 or 16:9 depending on object count
- Border: 2px solid border
- Minimum height: 400px on desktop, 300px on mobile
- Centered canvas with dark background for contrast

**Reactive Objects:**
- 3-5 circular objects positioned across canvas
- Size range: 30px-100px radius based on signal strength
- Smooth animations (60fps target)
- Visual feedback: pulsing effect at high signal levels

### Real-time Graph Panel

**Chart.js Configuration:**
- Fixed height: 400px
- X-axis: Time (last 100 data points, scrolling)
- Y-axis: Signal level (0.0 - 1.0 scale)
- Grid lines: subtle, non-distracting
- Line thickness: 2-3px
- Area fill beneath line with subtle gradient

**Graph Container:**
- White/light background for clarity
- Padding: p-6
- Title above graph: "Signal History"
- Legend if multiple signal types displayed

### Dashboard Header

**Top Bar Elements:**
- App title: "Brain-Signal Simulator" - text-2xl, 700 weight
- Subtitle: "FYP Research Demonstration" - text-sm
- Total height: h-16
- Border bottom separator
- Optional: simulation status indicator (running/paused)

### Cards and Panels

**Panel Style:**
- Rounded corners: rounded-lg
- Borders: border-2 for clear definition
- Padding: p-6 for content areas
- Shadow: subtle elevation (shadow-sm)

**Section Headers within Panels:**
- Uppercase labels: text-xs, 700 weight, tracking-wide
- Border-b underneath with pb-2 mb-4
- Icons from Material Icons positioned left of text

## Navigation & Controls

**Control Interactions:**
- Slider: Real-time update on drag, no "submit" needed
- Keyboard: Arrow keys for incremental adjustments (±0.05)
- Spacebar: Pause/resume simulation
- Reset button: Returns all values to defaults

**Button Specifications:**
- Primary action: px-6 py-3, rounded-md, 500 weight text
- Secondary action: px-4 py-2, outline style
- Icon buttons: 40px square, rounded-md

## Data Visualization Specifications

**Signal Responsiveness:**
- Update frequency: 30-60 FPS
- Smooth transitions: ease-out timing, 100ms duration
- No lag between input and visual feedback

**Color Mapping Logic:**
- Low signal (0.0-0.3): Cool tones visual representation
- Medium signal (0.3-0.7): Neutral/balanced representation
- High signal (0.7-1.0): Warm tones visual representation
- Graph line: Single consistent hue for clarity

## Animations

**Essential Only:**
- Slider thumb: scale on grab (scale-110)
- Signal value: gentle pulse when changing
- Canvas objects: smooth size/position transitions
- Graph: smooth line drawing as data updates
- NO decorative animations, parallax, or scroll effects

## Icon Library

**Material Icons via CDN:**
- Sliders/controls: tune, settings_input_component
- Keyboard: keyboard
- Graph/data: show_chart, timeline
- Status: fiber_manual_record (for live indicator)
- Reset: refresh

## Images

**No hero images required.** This is a functional dashboard application, not a marketing page. All visual interest comes from:
- Live p5.js canvas visualization
- Animated Chart.js graphs
- Dynamic signal displays

## Accessibility Considerations

- All sliders have aria-labels with current values
- Keyboard controls fully documented and functional
- Graph has descriptive text alternative
- High contrast maintained throughout
- Focus indicators on all interactive elements
- Monospace fonts for all numerical data ensure readability

## Responsive Breakpoints

- Desktop (lg+): 3-column layout as specified
- Tablet (md): 2-column - Controls + Canvas stacked, Graph below full-width
- Mobile (base): Single column stack - Controls → Canvas → Graph

**Critical:** Maintain minimum canvas size of 300x225px on mobile for usability.