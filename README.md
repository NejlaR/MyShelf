# MyShelf

MyShelf is a personal book library and reading tracker built with React Native, Expo SDK 58 and TypeScript.

Users can browse, filter and sort books, view details, check reading statistics, and create, edit or delete books.

Zustand manages the shared book collection. Zustand persist and AsyncStorage save books on the device so changes remain after restarting the app.

The five sample books are used when there is no saved collection. An empty saved collection remains empty.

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

The web output is configured as `single` in app.json.

## Week 4 - First Screens

- Five sample books with a shared TypeScript type.
- Reusable book cards with titles, authors and cover images.
- Reusable book details component.

## Week 5 - Theme and Layout

- Shared light and dark themes.
- Shared spacing, font sizes and corner radii.
- Themed screens, cards, headers and status bar.
- Responsive list layout:
  - One column below 600.
  - Two columns from 600.
  - Three columns from 900.
- Book details centred with a maximum width of 600.
- Safe area support and scrollable content.

## Week 6 - Main List Screen

- FlatList with a scrolling header and summary statistics.
- Empty-state messages.
- Reading-status filters.
- Long-press deletion with confirmation.
- Default, Newest and Longest sorting.
- Sorting uses a copy of the filtered array.
- Newest sorts by date added, descending.
- Longest sorts by page count, descending.

Loading errors, retry and pull-to-refresh were implemented for the fake API in earlier milestones. Server loading and refresh controls were removed in Week 11 because the saved device collection is now the source of truth.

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
- Errors thrown by submit actions are displayed in the form.
- The edit form starts with the selected book's values.
- Details update automatically after saving changes.
- Unknown edit IDs display Book not found after hydration.
- Cancel closes the form without submitting.

## Week 10 - Global Store

### Shared State

- A Zustand store holds the shared book collection.
- Library, Stats, details and edit read the same collection.
- useBook selects a book by ID for details and editing.
- Store actions add, update and delete books.
- Immutable updates use spread, map and filter.
- Statistics are calculated from books during render.
- Filters, sorting and form state remain local.

The fake API and its loading status were used in Week 10. Week 11 replaced them with local actions, persistence and a hydrated flag.

### State Plan

| State | Used by | Current decision |
| --- | --- | --- |
| Books | Library, Stats, details and edit | Global and persisted |
| Hydrated flag | Screens displaying saved books | Global; not persisted |
| Selected book | Details and edit | Selected from global books by ID |
| Summary statistics | Library and Stats | Derived during render |
| Reading-status filter | Library | Local |
| Sort order | Library | Local |
| Content width | Library | Local |
| Form values | Current create or edit form | Local |
| Validation visibility | Current form | Local |
| Saving indicator | Current form and modal | Local |
| Save error | Current form | Local |
| Reset indicator and feedback | About | Local |
| Splash animation and visibility | Splash component | Local |
| Collapsible section visibility | Collapsible component | Local |
| Web hydration checks | Web layouts and hooks | Local |

### Selector Stability

In Week 10, a render loop was reproduced by returning a new object containing books and loading status from a selector.

useShallow fixed the loop by reusing the previous result when the selected values had not changed.

After removing server loading in Week 11, the screens use separate selectors for individual values.

## Week 11 - Save Data on the Device

### Saved on the device

The app saves the book collection, including each book's:

- ID.
- Title and author.
- Reading status.
- Page count.
- Description.
- Cover URL.
- Date added.
- Optional reading date.

Creating, editing and deleting books updates the persisted collection.

The following state is not saved:

| State | Reason |
| --- | --- |
| Summary statistics and longest book | Derived from the book collection |
| Filtered and sorted lists | Derived from books and current controls |
| Selected book | Selected from the collection by route ID |
| Reading-status filter and sort order | Temporary controls for the Library screen |
| Form values and validation visibility | Temporary state for the current form |
| Validation messages | Derived from current form values |
| Saving and hydration flags | Describe the current session |
| Form errors and reset feedback | Temporary feedback |
| Reset progress | Temporary operation state |
| Layout measurements and web hydration checks | Depend on the current screen and environment |
| Splash animation and collapsible visibility | Temporary interface state |
| Store actions | Functions, not user data |

Only the books field is persisted through partialize.

### Persistence Configuration

- Middleware: Zustand persist.
- Storage: AsyncStorage through createJSONStorage.
- Storage key: `myshelf-books`.
- Storage version: `1`.
- Persisted state: `{ books }`.
- Initial collection: the five sample books from `src/data/books.ts`.

The stored JSON contains the persisted state and its version.

On the web, the saved entry can be inspected in browser developer tools under Application, Local Storage, and the current site.

### Local Data Flow

1. The store starts with a copy of the sample books.
2. Persist reads the saved collection from AsyncStorage.
3. Saved books replace the starting collection when available.
4. The hydrated flag becomes true after successful hydration.
5. Screens display the restored data.
6. User actions update the collection with set.
7. Persist writes the books field to device storage.

The store no longer calls the fake API.

The load and refresh actions, root loading effect, list retry button and pull-to-refresh controls have been removed.

New IDs are generated in the addBook action. Existing IDs and dates added are preserved when editing.

### Hydration

The hydrated flag starts as false and is not persisted.

onRehydrateStorage sets it to true after successful restoration.

Library, Stats, details, edit and Explore display a spinner while waiting.

The edit form mounts only after hydration, so its initial values come from the restored book.

Missing IDs display Book not found only after hydration.

If hydration fails, the error is logged and the hydrated flag remains false.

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

### Reset for Testing

The About screen includes a Reset Library button.

A native confirmation dialog offers Cancel and Reset.

After confirmation, the reset:

1. Clears the saved entry with persist.clearStorage().
2. Replaces the current collection with copies of the five sample books.
3. Persists the restored collection through the store update.
4. Displays a confirmation message.

Cancel leaves the collection unchanged.

The sample collection contains:

- 5 books.
- 1 currently reading.
- 2 finished.
- 1493 pages in total.

The reset is intended for testing and replaces added books, edits and deletions.

The native confirmation dialog is tested on the phone.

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
- `/about` - App description and reset
- `/new-book` - Create book
- `/edit-book/1` - Edit book

IDs 1 to 5 belong to the sample books. Newly created books receive generated IDs.

## Project Structure

- `app.json` - Expo configuration, including single web output.
- `src/app/_layout.tsx` - Root Stack and modal registration.
- `src/app/(tabs)/_layout.tsx` - Library and Stats tabs.
- `src/app/(tabs)/(library)/_layout.tsx` - Library Stack and header links.
- `src/app/(tabs)/(library)/index.tsx` - List, filters, sorting and deletion.
- `src/app/(tabs)/(library)/book/[id].tsx` - Book details and Edit link.
- `src/app/(tabs)/stats/_layout.tsx` - Stats Stack.
- `src/app/(tabs)/stats/index.tsx` - Statistics derived from saved books.
- `src/app/new-book.tsx` - Create modal using BookForm.
- `src/app/edit-book/[id].tsx` - Edit modal using BookForm.
- `src/app/about.tsx` - App description and confirmed reset.
- `src/app/explore.tsx` - Earlier details screen using the persisted collection.
- `src/app/+not-found.tsx` - Unknown-address screen.
- `src/components/BookCard.tsx` - Interactive book card.
- `src/components/BookDetails.tsx` - Book details display.
- `src/components/BookForm.tsx` - Shared create and edit form.
- `src/components/FormField.tsx` - Label, input and error message.
- `src/components/EmptyState.tsx` - Empty-state messages.
- `src/components/FilterChip.tsx` - Filter, sort and status buttons.
- `src/components/shelf-screen.tsx` - Shared scrollable container.
- `src/store/books-store.ts` - Persisted collection and local book actions.
- `src/store/use-book.ts` - Selects one book from the store by ID.
- `src/utils/validate-book.ts` - Form types and validation.
- `src/types.ts` - Shared Book type.
- `src/data/books.ts` - Initial sample collection.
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

- Data is saved separately on each device and browser.
- There is no cloud synchronization or user login.
- Clearing app or browser storage can remove saved books.
- Reset replaces the current collection with the sample books.
- Storage read failures are logged; there is no recovery screen yet.
- Storage write failures do not have a dedicated user-facing recovery flow.
- Sample dates and page counts are demonstration values.
- Existing cover images require internet access.
- New books currently have no cover image.
- Reading dates use text input rather than a native date picker.
- Delete and reset confirmation dialogs use native Alert and are tested on the phone.
- Supabase integration, device image selection and an Android APK are later milestones.

## Manual Checks

### List and Navigation

- Switch between light and dark mode.
- Resize the browser to check responsive columns.
- Increase system text size and check wrapping.
- Check reading-status filters and sorting.
- Long-press a book and check Cancel and Delete.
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

### Persistence and Hydration

- Add a book, edit another and delete a third.
- Record the Stats totals.
- Completely close Expo Go from recent apps.
- Reopen the same project.
- Check that all three changes remain.
- Check that Stats shows the same totals.
- Open an existing edit route directly in the browser and reload.
- Check that the form is filled after hydration.
- Check that missing IDs display Book not found after hydration.
- Delete all books and restart; the collection should remain empty.
- Inspect `myshelf-books` in browser Local Storage.
- Check that saved state contains books, without actions or temporary flags.

### Reset

- Open About and press Reset Library.
- Choose Cancel and check that nothing changes.
- Choose Reset and check that the five sample books return.
- Check Stats: 5 books, 1 reading, 2 finished and 1493 pages.
- Completely close and reopen Expo Go.
- Check that the sample collection remains.

The phone uses portrait orientation. Different widths are tested in the browser.

Native keyboard behaviour and confirmation dialogs are tested on the phone.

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
- `persist` saves and restores selected store data.
- `createJSONStorage` converts the persisted state to and from JSON.
- `AsyncStorage` stores data on the device.
- `partialize` includes only books in the saved state.
- `onRehydrateStorage` marks successful hydration.
- `hydrated` prevents screens from displaying data before restoration finishes.
- Store actions change the collection through set.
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
- `useSyncExternalStore` keeps initial web layout checks consistent.
- `onLayout` measures the available card width.
- `StyleSheet.create` and `useTheme` provide shared styling.
- `NativeTabs` and `Stack` organise navigation.
- `Link` and `router.push` open screens.
- `useLocalSearchParams` reads the book ID.
- `router.canGoBack()` and `router.replace('/')` support directly opened screens.
- `Alert.alert` asks for confirmation before deletion or reset.

## Feature Checklist

- [x] Initial sample books with TypeScript types
- [x] Reusable cards and details
- [x] Light and dark themes
- [x] Responsive list layout
- [x] Empty states and hydration indicators
- [x] Reading-status filters
- [x] Deletion with confirmation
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
- [x] Local actions for creating, editing and deleting books
- [x] Shared book selection by ID
- [x] Data saved on the device
- [x] Zustand persist with AsyncStorage
- [x] Only book data saved through partialize
- [x] Screens wait for hydration
- [x] Device restart test
- [x] Reset to sample books with confirmation
- [ ] Supabase login and book storage
- [ ] Select cover images from the device
- [ ] Android APK with app icon and splash screen