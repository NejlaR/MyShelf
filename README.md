# MyShelf

MyShelf is a personal book library and reading tracker built with React Native, Expo SDK 58 and TypeScript.

The app starts with five sample books. Users can browse, filter and sort books, view details, check reading statistics, and create, edit or delete books.

Shared application data is managed with Zustand. The current version uses a fake in-memory API.

## Run the App

```sh
npm install
npm start
```

Scan the QR code with a compatible Expo Go version. Connect the phone and computer to the same Wi-Fi network.

Press `w` in the Expo terminal to open the web version.

If PowerShell blocks npm, use:

```sh
npm.cmd install
npm.cmd start
```

## Week 4 - First Screens

- Sample books with a shared TypeScript type.
- Reusable book cards with titles, authors and cover images.
- Reusable book details component.

## Week 5 - Theme and Layout

- Shared light and dark themes.
- Shared spacing, font sizes and corner radii.
- Themed screens, cards, headers and status bar.
- Responsive layout:
  - One column below 600.
  - Two columns from 600.
  - Three columns from 900.
- Book details centred with a maximum width of 600.
- Safe area support and scrollable content.

## Week 6 - Main List Screen

- FlatList with a scrolling header and summary statistics.
- Empty, loading and error states.
- Retry and pull-to-refresh.
- Reading-status filters.
- Long-press deletion with confirmation.
- Default, Newest and Longest sorting.
- Sorting uses a copy of the filtered array.
- Newest sorts by date added, descending.
- Longest sorts by page count, descending.

## Week 7 - List-to-Detail Navigation

- About screen linked from the Library header.
- Dynamic book details route: `/book/[id]`.
- Tap a card to open the selected book.
- Book title displayed in the navigation header.
- Scrollable book details.
- Missing-book and unknown-address messages.
- Return button for directly opened details.
- Typed routes.

## Week 8 - Tabs and a Modal

- Library and Stats native tabs with labels and platform icons.
- A themed Stack in each tab.
- Book details remain inside the Library tab.
- Switching tabs preserves the Library navigation state.
- Stats displays totals and the longest book.
- Link from Stats to book details.
- Add Book modal above the tabs.
- Initial routes support directly opened screens.
- Web tab rendering waits for hydration.

## Week 9 - Create and Edit Forms

### Book Form Plan

| Field | Input | Keyboard | Validation |
| --- | --- | --- | --- |
| Title | Text | Default | Required; cannot contain only spaces |
| Author | Text | Default | Required; cannot contain only spaces |
| Pages | Number | Decimal pad | Required; positive number; comma decimals are accepted |
| Reading date | Optional date text | Numbers and punctuation | Real date in YYYY-MM-DD format; cannot be in the future |
| Reading status | Choice chips | None | Select Currently Reading, Want to Read or Finished |
| Add description | Switch | None | Off by default for new books; shows the description field when enabled |
| Description | Multiline text | Default | Optional; omitted when the switch is off |

The ID and date added are generated automatically.

New books currently have no cover image.

The same BookForm component is used for creating and editing books.

### Implemented Form Features

- Reusable FormField with themed inputs and error messages.
- Controlled inputs stored in one state object.
- Appropriate keyboards and Next navigation.
- Reading-status choices and an optional description switch.
- Validation in a separate function.
- Errors are calculated from current values rather than stored in state.
- Messages appear after the first Save attempt.
- Messages disappear as fields are corrected.
- KeyboardAvoidingView and ScrollView support keyboard handling.
- Save remains accessible above the keyboard.
- New books are added to the beginning of the shared collection.
- The Library updates automatically through the shared store.
- Saving indicator and duplicate-submit protection.
- Save failures are displayed in the form.
- The edit form starts with the selected book's values.
- Details update automatically after saving changes.
- Unknown edit IDs display Book not found.
- Cancel closes the form without submitting.

## Week 10 - Global Store

### Implemented Store Features

- Shared books, loading status and loading error in a Zustand store.
- Loading states: idle, loading, error and ready.
- Initial loading triggered from the root layout.
- A loading guard prevents simultaneous initial load requests.
- Only the store calls the fake API.
- Store actions for loading, refreshing, adding, updating and deleting books.
- Immutable store updates using spread, map and filter.
- Library, Stats, details and edit read the same shared collection.
- useBook selects a book by ID for details and editing.
- Direct links wait for loading before showing a missing-book message.
- Failed loading displays an error and a Try again control on the main screens.
- Statistics update after changes without reloading.
- Empty collections display zero totals and an empty-state message.
- Filters, sorting, refresh indicators and form state remain local.

### State Plan

| State | Used by | Decision |
| --- | --- | --- |
| Books | Library, Stats, details and edit | Global Zustand store |
| Loading status | Library, Stats, details and edit | Global Zustand store |
| Loading error | Screens that display loading errors | Global Zustand store |
| Selected book | Details and edit | Select from global books by ID |
| Reading-status filter | Library | Local |
| Sort order | Library | Local |
| Refreshing indicator | Library | Local |
| Content width | Library | Local |
| Form values | Current create or edit form | Local |
| Validation visibility | Current form | Local |
| Saving indicator | Current form and modal | Local |
| Save error | Current form | Local |
| Splash animation and visibility | Splash component | Local |
| Collapsible section visibility | Collapsible component | Local |
| Hydration checks | Web layouts and hooks | Local |

Summary statistics are calculated from the shared books during render.

Validation messages are calculated from the current form values.

The local retry counter has been removed; Try again calls the store's load action.

### Selector Stability

A selector returning a new object on every call can cause a render loop.

This was reproduced on the Stats screen by combining books and status in an object without useShallow.

The Stats screen uses useShallow to reuse the previous result when the selected books and status have not changed.

Other screens use separate selectors for individual values.

### Data Flow

1. The root layout calls the store's load action.
2. The store fetches books from the fake API.
3. Screens select the shared data they need.
4. Create, edit and delete controls call store actions.
5. Each action awaits the API before updating the shared collection.
6. Screens subscribed to changed values update automatically.

The fake API manages its own in-memory collection. The Zustand store updates its array immutably.

## Week 11 - Save Data on the Device

### Restart Test

Tested on a phone using Expo Go:

- Added a new book.
- Edited another book's title.
- Deleted a third book.
- Completely closed Expo Go from recent apps.
- Reopened Expo Go and the same project.

All three changes remained after restarting.
Stats showed the same totals before and after the restart:
5 books, 1 currently reading, 3 finished and 1178 pages.

### Saved on the device

The app will save the book collection, including each book's ID,
title, author, reading status, page count, description, cover URL,
date added and optional reading date.

Creating, editing and deleting books will update the saved collection.

The following state will not be saved:

| State | Reason |
| --- | --- |
| Summary statistics and longest book | Derived from the book collection |
| Filtered and sorted lists | Derived from books and current controls |
| Selected book | Selected from the collection by route ID |
| Reading-status filter and sort order | Temporary controls for the Library screen |
| Form values and validation visibility | Temporary state for the current form |
| Validation messages | Derived from current form values |
| Loading, refreshing, saving and hydration flags | Describe the current session |
| Loading and saving errors | Temporary feedback |
| Layout measurements and web hydration checks | Depend on the current screen and environment |
| Splash animation and collapsible visibility | Temporary interface state |

Only book data will be persisted. Store actions will not be saved.

## Navigation Structure

```text
Root Stack
├── (tabs)
│   ├── (library) - Library Stack
│   │   ├── index
│   │   └── book/[id]
│   └── stats - Stats Stack
│       └── index
├── about
├── new-book - Create modal
├── edit-book/[id] - Edit modal
└── +not-found
```

Main addresses:

- `/` - Library
- `/book/1` - Book details
- `/stats` - Reading statistics
- `/about` - App description
- `/new-book` - Create book
- `/edit-book/1` - Edit book

## Project Structure

- `src/app/_layout.tsx` - Root Stack, modal registration and initial store loading.
- `src/app/(tabs)/_layout.tsx` - Library and Stats tabs.
- `src/app/(tabs)/(library)/_layout.tsx` - Library Stack and header links.
- `src/app/(tabs)/(library)/index.tsx` - List, filters, sorting, refresh and store-based deletion.
- `src/app/(tabs)/(library)/book/[id].tsx` - Shared book details and Edit link.
- `src/app/(tabs)/stats/_layout.tsx` - Stats Stack.
- `src/app/(tabs)/stats/index.tsx` - Statistics derived from the store.
- `src/app/new-book.tsx` - Create modal using BookForm and the addBook action.
- `src/app/edit-book/[id].tsx` - Edit modal using BookForm and the updateBook action.
- `src/app/about.tsx` - App description.
- `src/app/+not-found.tsx` - Unknown-address screen.
- `src/components/BookCard.tsx` - Interactive book card.
- `src/components/BookDetails.tsx` - Book details display.
- `src/components/BookForm.tsx` - Shared create and edit form.
- `src/components/FormField.tsx` - Label, input and error message.
- `src/components/EmptyState.tsx` - Empty-state messages.
- `src/components/FilterChip.tsx` - Filter, sort and status buttons.
- `src/components/shelf-screen.tsx` - Shared scrollable container.
- `src/store/books-store.ts` - Shared collection, loading state and API actions.
- `src/store/use-book.ts` - Selects one book from the store by ID.
- `src/utils/validate-book.ts` - Form types and validation.
- `src/types.ts` - Shared Book type.
- `src/data/books.ts` - Initial sample collection.
- `src/data/api.ts` - Fake in-memory API for loading, lookup, creation, updates and deletion.
- `src/constants/theme.ts` - Colours and design scales.
- `src/hooks/use-theme.ts` - Theme selection.
- `src/hooks/use-header-options.ts` - Shared header options.
- `docs/` - Screenshots.

## Screenshots

### Library Tab - Week 8

![Library tab](docs/week8-library.jpg)

### Stats Tab - Week 8

![Stats tab](docs/week8-stats.jpg)

### Earlier Light Theme

![Home in light mode](docs/home-light.png)

### Earlier Dark Theme

![Home in dark mode](docs/home-dark.jpg)

## Current Limitations

- Books are stored only in memory.
- A full app reload restores the initial sample collection.
- Changes are not shared between separate app sessions or devices.
- Sample dates and page counts are demonstration values.
- Existing cover images require internet access.
- New books currently have no cover image.
- Reading dates use text input rather than a native date picker.
- Accounts, persistent storage and device image selection are later milestones.

## Manual Checks

### List and Navigation

- Switch between light and dark mode.
- Resize the browser to check responsive columns.
- Increase system text size and check wrapping.
- Check filters, sorting, loading, errors and retry.
- Pull down to refresh.
- Long-press a book and check Cancel and Delete.
- Refresh after deletion and check that the book does not return.
- Open details and return to the list.
- Switch tabs while details are open.
- Open the longest book from Stats.
- Check direct links and unknown addresses.

### Create and Edit Forms

- Open Add and check that the form starts empty.
- Check Next navigation and the numeric keyboard.
- Select each reading status.
- Turn the description switch on and off.
- Press Save with empty fields.
- Check that spaces alone are rejected.
- Check invalid page counts and correct them.
- Check that comma decimal values are accepted.
- Check invalid and future reading dates.
- Check that errors disappear while correcting fields.
- Keep the keyboard open and press Save once.
- Scroll the form and check keyboard dismissal.
- Save a new book and check that it appears first with All and Default selected.
- Double-tap Save and check that only one book is created.
- Open Edit and check the prefilled values.
- Change the title and page count, then save.
- Check that details and the navigation title update.
- Check that Cancel does not submit changes.
- Open `/edit-book/99` and check Book not found.

### Shared Store

- Check that initial store loading runs once at startup.
- Switch tabs and check that loading does not run again.
- Add a Finished book and check the updated Stats totals.
- Edit its page count and check the updated page total.
- Delete it and check that Stats updates without refreshing.
- Delete all books and check zero totals and empty states.
- Open `/book/1` directly and reload the page.
- Open `/edit-book/1` directly and reload the page.
- Check that valid direct links display data after loading.
- Check that missing IDs display Book not found after loading.
- Reproduce the combined-selector render loop temporarily.
- Restore useShallow and check that Stats works again.

The phone uses portrait orientation. Different widths are tested in the browser.

Native keyboard behaviour is tested on the phone.

## Code Checks

```sh
npx tsc --noEmit
npm run lint
```

PowerShell alternatives:

```sh
npx.cmd tsc --noEmit
npm.cmd run lint
```

## Code Explanation

- `useBooksStore` selects shared data and actions.
- `useBook` selects a book by ID.
- `useShallow` stabilizes the combined Stats selector.
- The root layout's `useEffect` starts initial loading.
- Store actions await the fake API and update shared state.
- Spread adds a book to a new array.
- `map` replaces an edited book in a new array.
- `filter` removes a deleted book from a new array.
- `useState` stores local screen and form state.
- `value` and `onChangeText` connect inputs to state.
- `setField` updates one field while preserving the others.
- `useRef` stores input references and prevents duplicate submissions.
- `.focus()` moves to the next input.
- `validateBook` returns messages for invalid fields.
- `submitted` controls when validation messages become visible.
- `KeyboardAvoidingView` adjusts space above the keyboard.
- `keyboardShouldPersistTaps="handled"` allows button presses while the keyboard is open.
- `BookForm` receives initialValues, submitLabel and onSubmit.
- `filter`, `reduce` and `sort` derive displayed data.
- `useWindowDimensions` selects the column count.
- `useSyncExternalStore` keeps the initial web layout consistent.
- `onLayout` measures the available card width.
- `StyleSheet.create` and `useTheme` provide shared styling.
- `NativeTabs` and `Stack` organise navigation.
- `Link` and `router.push` open screens.
- `useLocalSearchParams` reads the book ID.
- `router.canGoBack()` and `router.replace('/')` support closing directly opened screens.

## Feature Checklist

- [x] Initial sample books with TypeScript types
- [x] Reusable cards and details
- [x] Light and dark themes
- [x] Responsive list layout
- [x] Empty, loading and error states
- [x] Retry and pull-to-refresh
- [x] Reading-status filters
- [x] Deletion with confirmation through the shared store
- [x] Sorting by date added and page count
- [x] Dynamic list-to-detail navigation
- [x] About screen
- [x] Missing-book and unknown-address handling
- [x] Library and Stats native tabs
- [x] Separate themed Stack in each tab
- [x] Reading statistics
- [x] Link from Stats to book details
- [x] Create and edit modals with Cancel and Save
- [x] Initial routes for direct links
- [x] Add and edit books with validation
- [x] Keyboard handling and Next navigation
- [x] Duplicate-submit protection
- [x] Shared state with Zustand
- [x] Store actions for loading, refreshing, creating, editing and deleting
- [x] Shared book selection by ID
- [x] Stable combined selector with useShallow
- [ ] Local persistence
- [ ] Supabase login and book storage
- [ ] Select cover images from the device
- [ ] Android APK with app icon and splash screen