# MoSCoW Plan: "Today's Tasks" Dropdown Feature

## Project Overview
Create a new dropdown menu called "Today's Tasks" that dynamically populates with all daily routines plus the cleaning routine scheduled for today. Each option, when selected, loads that specific routine's tasks and supplies.

---

## System Architecture

### Two Dropdown Menus

**Dropdown 1: Routines (EXISTING)**
- Contains all predefined routines
- EXCLUDES daily routines (morning, evening, any future daily routines)
- Display names should be cleaned (no day/month/week prefixes)
- Examples: "Clean Living Room", "Laundry (Basic)", "Kitchen Deep Clean"

**Dropdown 2: Today's Tasks (NEW - TO BE CREATED)**
- Dynamically populated based on current date
- Contains:
  - ALL daily routines (morning, evening, any future additions)
  - The ONE cleaning routine scheduled for today (weekly/monthly/yearly)
- Display names cleaned of date/time context
- User selects one option to load that specific routine

---

## Logic Explanation: Routine Name Cleaning

### Current Routine Names (with prefixes)
- "Monday - Vacuum/Mop Floors"
- "Wednesday - Dust"
- "Monthly - 2nd Tuesday - Furniture and Cabinets"
- "July - Shampoo Carpet"
- "Morning Routine"
- "Evening Routine"

### Required Display Names (prefixes removed)
- "Vacuum/Mop Floors"
- "Dust"
- "Furniture and Cabinets"
- "Shampoo Carpet"
- "Morning Routine" (no change needed)
- "Evening Routine" (no change needed)

### Cleaning Logic
Remove these patterns from routine names:
1. Day prefixes: `"Monday - "`, `"Tuesday - "`, `"Wednesday - "`, `"Thursday - "`, `"Friday - "`, `"Saturday - "`, `"Sunday - "`
2. Monthly prefixes: `"Monthly - 1st Tuesday - "`, `"Monthly - 2nd Tuesday - "`, `"Monthly - 3rd Tuesday - "`, `"Monthly - 4th Tuesday - "`
3. Month prefixes: `"January - "`, `"February - "`, `"March - "`, `"April - "`, `"May - "`, `"June - "`, `"July - "`, `"August - "`, `"September - "`, `"October - "`, `"November - "`, `"December - "`

### Implementation Approach

**Using displayName Property**
Each routine in routines.js has a displayName property with the cleaned name:
```javascript
{
    id: 'monday_vacuum_mop',
    name: 'Monday - Vacuum/Mop Floors',
    displayName: 'Vacuum/Mop Floors',
    frequency: 'weekly',
    schedule: { type: 'weekly', dayOfWeek: 1 },
    // ...
}
```

To display in dropdowns, simply use:
```javascript
routine.displayName
```

---

## Logic Explanation: Today's Tasks Dropdown Population

### Step 1: Get Today's Date Components
```javascript
const today = new Date();
const dayOfWeek = today.getDay() || 7;  // 1-7
const month = today.getMonth() + 1;      // 1-12
const weekOfMonth = Math.ceil(today.getDate() / 7);  // 1-5
```

### Step 2: Get All Routines for Today
```javascript
const todaysRoutines = routines.getRoutinesForDate(today);
```

This returns an array containing:
- All daily routines (currently: morning, evening)
- The weekly routine for today's day of week
- Possibly a monthly routine (if 1st, 2nd, or 3rd Tuesday)
- Possibly a yearly routine (if 4th Tuesday of any month)

### Step 3: Separate Daily vs Cleaning Routines
```javascript
const dailyRoutines = todaysRoutines.filter(r => r.frequency === 'daily');
const cleaningRoutine = todaysRoutines.find(r => 
    r.frequency === 'weekly' || 
    r.frequency === 'monthly' || 
    r.frequency === 'yearly'
);
```

### Step 4: Build Dropdown Options
```javascript
const dropdownOptions = [
    // Add all daily routines (dynamically, not hardcoded)
    ...dailyRoutines.map(r => ({
        label: getDisplayName(r),  // or r.displayName
        routineId: r.id
    })),
    
    // Add today's cleaning routine
    {
        label: getDisplayName(cleaningRoutine),  // or cleaningRoutine.displayName
        routineId: cleaningRoutine.id
    }
];
```

### Step 5: Populate Dropdown UI
Render dropdown with these options dynamically generated.

---

## Example Scenarios

### Scenario 1: Wednesday, October 16, 2024
**Date Components:**
- dayOfWeek: 3 (Wednesday)
- month: 10 (October)
- weekOfMonth: 3

**Routines Matched:**
- Morning Routine (daily)
- Evening Routine (daily)
- Wednesday - Dust (weekly, dayOfWeek: 3)

**Today's Tasks Dropdown Shows:**
1. Morning Routine
2. Evening Routine
3. Dust

### Scenario 2: Tuesday, October 8, 2024 (2nd Tuesday)
**Date Components:**
- dayOfWeek: 2 (Tuesday)
- month: 10 (October)
- weekOfMonth: 2

**Routines Matched:**
- Morning Routine (daily)
- Evening Routine (daily)
- Monthly - 2nd Tuesday - Furniture and Cabinets (monthly, weekOfMonth: 2)

**Today's Tasks Dropdown Shows:**
1. Morning Routine
2. Evening Routine
3. Furniture and Cabinets

### Scenario 3: Tuesday, July 23, 2024 (4th Tuesday)
**Date Components:**
- dayOfWeek: 2 (Tuesday)
- month: 7 (July)
- weekOfMonth: 4

**Routines Matched:**
- Morning Routine (daily)
- Evening Routine (daily)
- July - Shampoo Carpet (yearly, month: 7, weekOfMonth: 4)

**Today's Tasks Dropdown Shows:**
1. Morning Routine
2. Evening Routine
3. Shampoo Carpet

### Scenario 4: Monday, October 14, 2024
**Date Components:**
- dayOfWeek: 1 (Monday)
- month: 10 (October)
- weekOfMonth: 2

**Routines Matched:**
- Morning Routine (daily)
- Evening Routine (daily)
- Monday - Vacuum/Mop Floors (weekly, dayOfWeek: 1)

**Today's Tasks Dropdown Shows:**
1. Morning Routine
2. Evening Routine
3. Vacuum/Mop Floors

---

## MoSCoW Requirements

### MUST HAVE (Critical - Core Functionality)

#### M1: Today's Tasks Dropdown UI Component
- Create a new dropdown menu labeled "Today's Tasks"
- Position near or alongside existing routines dropdown
- Clearly distinguishable from existing routines dropdown

#### M2: Dynamic Daily Routine Population
- Query all routines where `frequency === 'daily'`
- Add ALL daily routines to dropdown (NOT hardcoded to just 2)
- Future-proof: automatically includes any new daily routines added later
- Display using cleaned names (displayName or getDisplayName function)

#### M3: Dynamic Cleaning Routine Population
- Use `getRoutinesForDate(today)` to find today's scheduled routines
- Filter to get the cleaning routine (weekly/monthly/yearly)
- Add this routine to dropdown with cleaned name
- Handle case where no cleaning routine exists for today (e.g., Sunday)

#### M4: Dropdown Option Formatting
- Each option shows clean routine name (no day/month/week prefixes)
- Options are clearly clickable/selectable
- Visual indication of current selection

#### M5: Single Routine Loading
- When user selects an option, load ONLY that routine
- Clear existing tasks and supplies before loading
- Populate tasks and supplies from selected routine
- Confirm to user which routine was loaded

#### M6: Clean Name Implementation
- Add displayName property to ALL routines in routines.js
- Daily routines: displayName same as name (e.g., "Morning Routine")
- Weekly routines: displayName without day prefix (e.g., "Vacuum/Mop Floors")
- Monthly routines: displayName without "Monthly - Xth Tuesday -" prefix (e.g., "Appliances")
- Yearly routines: displayName without month prefix (e.g., "Kitchen Cabinets/Drawers")
- Use routine.displayName for all dropdown displays

---

### SHOULD HAVE (Important - Enhanced Experience)

#### S1: Existing Routines Dropdown Filtering
- Modify existing routines dropdown to EXCLUDE daily routines
- Only show: predefined routines, weekly, monthly, yearly (non-daily)
- Also display with cleaned names (no prefixes)

#### S2: Visual Separation of Dropdown Sections
- If possible, add visual separator or section headers in dropdown
- Example: "Daily Routines" header before morning/evening
- Example: "Today's Cleaning" header before the cleaning task
- Makes it clearer what each option represents

#### S3: No Cleaning Task Edge Case Handling
- Handle days with no weekly/monthly/yearly task (like Sunday)
- Options:
  - Show placeholder: "No scheduled cleaning task"
  - Or simply show only daily routines
  - Or show "Rest Day" or "Catch-up Day"

#### S4: Loading Confirmation Message
- After loading routine, show user-friendly message
- Example: "Loaded: Vacuum/Mop Floors"
- Display number of tasks and supplies loaded
- Helps user confirm the right routine loaded

#### S5: Dropdown State Persistence
- Remember which option was last selected
- Restore selection on page reload (optional)
- Clear selection when user loads different routine manually

---

### COULD HAVE (Nice to Have - Future Enhancements)

#### C1: Preview Tooltip
- Hover over dropdown option to see task preview
- Shows 2-3 example tasks from that routine
- Helps user decide which routine to load

#### C2: Time-based Smart Defaults
- If it's morning (before noon), auto-select "Morning Routine"
- If it's evening (after 5pm), auto-select "Evening Routine"
- Otherwise, auto-select today's cleaning routine
- User can still manually change selection

#### C3: Quick Load Button
- Add small "Load" button next to dropdown
- Loads currently selected routine without requiring re-selection
- Useful if user wants to reload the same routine

#### C4: Add Custom Daily Routines
- Future: Allow user to create additional daily routines
- Example: "Midday Routine", "Before Bed Routine"
- These would automatically appear in Today's Tasks dropdown
- Architecture already supports this (not hardcoded)

#### C5: Routine Icons
- Add small icons next to each option
- Sun icon for Morning, Moon for Evening
- Cleaning-related icons for tasks (mop, duster, etc.)
- Improves visual scanning of dropdown

#### C6: Keyboard Shortcuts
- Alt+M for Morning Routine
- Alt+E for Evening Routine
- Alt+T for Today's cleaning task
- Quick access for power users

---

### WON'T HAVE (Out of Scope - Not in Current Version)

#### W1: Multiple Routine Selection
- User can only load one routine at a time
- No checkboxes or multi-select functionality
- (This keeps the UI simple and focused)

#### W2: Routine Scheduling/Calendar View
- No visual calendar showing all scheduled routines
- No way to view future or past routines in a calendar
- (Focus is only on "today")

#### W3: Task Completion Tracking
- No marking tasks as complete/incomplete
- No progress bars or completion percentages
- (This is task management, not routine loading)

#### W4: Routine Reordering
- Options appear in fixed order (daily first, then cleaning)
- User cannot rearrange dropdown options
- Order is determined by logic, not user preference

#### W5: Smart Suggestions
- No AI-based suggestions for which routine to load
- No "You usually load this routine at this time" features
- Keep it simple and deterministic

---

## Implementation Steps (Suggested Order)

### Phase 1: Verify displayName Properties
1. Confirm all routines in routines.js have displayName property
2. Verify displayName values are correct (no prefixes for cleaning tasks)
3. Test: Load routines.js and check that all displayName values exist

### Phase 2: Today's Tasks Dropdown (Core)
5. Create Today's Tasks dropdown UI component
6. Implement logic to query all daily routines dynamically
7. Implement logic to find today's cleaning routine
8. Combine into dropdown options array
9. Populate dropdown with these options
10. Test: Verify dropdown shows correct options for various dates

### Phase 3: Selection and Loading
11. Implement selection handler for dropdown
12. When option selected, call `routines.loadRoutine(routineId)`
13. Add visual feedback/confirmation message
14. Test: Verify each option loads correctly

### Phase 4: Existing Dropdown Modification
15. Modify existing routines dropdown to exclude daily routines
16. Apply name cleaning to existing dropdown options as well
17. Test: Verify both dropdowns work independently

### Phase 5: Edge Cases and Polish
18. Handle Sunday or days with no cleaning routine
19. Add loading states if needed
20. Test edge cases (5th week, February, etc.)

---

## Technical Specifications

### Data Structure: Dropdown Option
```javascript
{
    label: String,      // Display name (cleaned)
    routineId: String,  // ID to load when selected
    frequency: String   // Optional: for visual grouping
}
```

### Function: Populate Today's Tasks Dropdown
```javascript
function populateTodaysTasksDropdown() {
    const today = new Date();
    const todaysRoutines = routines.getRoutinesForDate(today);
    
    // Separate daily and cleaning routines
    const dailyRoutines = todaysRoutines.filter(r => r.frequency === 'daily');
    const cleaningRoutine = todaysRoutines.find(r => 
        r.frequency === 'weekly' || 
        r.frequency === 'monthly' || 
        r.frequency === 'yearly'
    );
    
    // Build options array
    const options = [
        // All daily routines (dynamic, not hardcoded)
        ...dailyRoutines.map(r => ({
            label: r.displayName,
            routineId: r.id,
            frequency: 'daily'
        }))
    ];
    
    // Add cleaning routine if exists
    if (cleaningRoutine) {
        options.push({
            label: cleaningRoutine.displayName,
            routineId: cleaningRoutine.id,
            frequency: cleaningRoutine.frequency
        });
    }
    
    return options;
}
```

### Function: Handle Dropdown Selection
```javascript
function handleTodaysTaskSelection(routineId) {
    // Load the selected routine
    routines.loadRoutine(routineId);
    
    // Optional: Show confirmation
    const routine = PREDEFINED_ROUTINES.find(r => r.id === routineId);
    console.log(`Loaded: ${routine.displayName}`);
}
```

---

## Testing Scenarios

### Test Case 1: Wednesday (Regular Weekly Day)
- **Date**: Wednesday, October 16, 2024
- **Expected Options**: Morning Routine, Evening Routine, Dust
- **Test**: Select "Dust", verify tasks load correctly

### Test Case 2: 2nd Tuesday (Monthly)
- **Date**: Tuesday, October 8, 2024
- **Expected Options**: Morning Routine, Evening Routine, Furniture and Cabinets
- **Test**: Select "Furniture and Cabinets", verify tasks load

### Test Case 3: 4th Tuesday in July (Yearly)
- **Date**: Tuesday, July 23, 2024
- **Expected Options**: Morning Routine, Evening Routine, Shampoo Carpet
- **Test**: Select "Shampoo Carpet", verify tasks load

### Test Case 4: Sunday (No Cleaning Task)
- **Date**: Sunday, October 13, 2024
- **Expected Options**: Morning Routine, Evening Routine, [No cleaning task or placeholder]
- **Test**: Verify dropdown handles missing cleaning routine gracefully

### Test Case 5: Name Cleaning Verification
- **Test**: Load dropdown on various days
- **Verify**: No options show "Monday -", "Monthly -", "July -" prefixes
- **Verify**: All names are clean and readable

### Test Case 6: Dynamic Daily Routine Support
- **Setup**: Add a third daily routine to routines.js (e.g., "Midday Routine")
- **Expected**: Dropdown now shows 4 options (Morning, Midday, Evening, Cleaning)
- **Verify**: New daily routine appears without code changes

---

## Success Criteria

### Minimum Viable Product (MVP)
- Today's Tasks dropdown exists and is visible
- Dropdown dynamically populates with daily routines (not hardcoded)
- Dropdown shows today's cleaning routine with clean name
- Selecting an option loads that routine correctly
- Works on all days of the week/month/year

### Full Feature Complete
- Existing routines dropdown excludes daily routines
- Both dropdowns use cleaned names (no prefixes)
- Edge cases handled (Sunday, 5th week, etc.)
- Visual feedback when routine loads
- Code is maintainable and well-documented

---

## Architecture Notes for AI Implementation

### Key Design Principles

1. **Not Hardcoded**: Do NOT hardcode "Morning Routine" and "Evening Routine" as the only daily options. Query dynamically using `frequency === 'daily'`.

2. **Name Display**: Use routine.displayName property for all dropdown displays. This property already exists in routines.js with cleaned names.

3. **Single Responsibility**: Today's Tasks dropdown only handles loading one routine at a time, not aggregating multiple routines.

4. **Extensibility**: System must automatically handle new daily routines added in the future without code changes.

5. **Edge Cases**: Handle days where no cleaning routine exists (Sunday) gracefully.

### Recommended Implementation Order

1. Verify all routines have displayName property
2. Build Today's Tasks dropdown population logic using routine.displayName
3. Wire up selection handler
4. Test thoroughly with various dates
5. Modify existing routines dropdown to use displayName and exclude daily routines

### Common Pitfalls to Avoid

- Don't hardcode the daily routine list
- Don't load multiple routines when user selects one option
- Don't forget to use routine.displayName for labels (not routine.name)
- Don't forget to handle Sunday (no weekly routine defined)
- Don't forget to handle 5th week of month edge cases
- Don't forget to exclude daily routines from existing routines dropdown

---

## Summary for AI

Create a new dropdown called "Today's Tasks" that dynamically populates with:
1. ALL daily routines (queried using `frequency === 'daily'`, NOT hardcoded)
2. The one cleaning routine scheduled for today (weekly/monthly/yearly)

Display names should use routine.displayName property which already exists in routines.js with all prefixes removed. When user selects an option, load only that routine. The existing routines dropdown should be modified to exclude daily routines and also use routine.displayName for labels.

The system must be extensible - adding new daily routines to routines.js should automatically add them to the Today's Tasks dropdown without code changes.
