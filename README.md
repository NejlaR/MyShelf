# MyShelf

MyShelf is a personal book library and reading tracker built with React Native, Expo SDK 58 and TypeScript.

The current version uses five sample books. Users can browse books, filter and sort the collection, view book details and check reading statistics.

## Run the App

```sh
npm install
npm start
```

Scan the QR code with a compatible Expo Go version. Connect the phone and computer to the same Wi-Fi network.

To open the web version, press `w` in the Expo terminal.

If PowerShell blocks npm, use:

```sh
npm.cmd install
npm.cmd start
```

## Week 4 - First Screens

- Five sample books with a shared TypeScript type.
- Reusable book cards with cover images, titles and authors.
- Reusable book details component.

## Week 5 - Theme and Layout

- Shared light and dark colour themes.
- Automatic theme selection based on the device setting.
- Shared spacing, font sizes and corner radii.
- Themed screens, cards, headers and status bar.
- Responsive layout: one column below 600, two from 600 and three from 900.
- Book details centred with a maximum width of 600.
- Safe area support and scrollable content.

## Week 6 - Main List Screen

- FlatList with a scrolling header and summary statistics.
- Empty, loading and error states.
- Retry button and pull-to-refresh.
- Filters for Currently Reading, Want to Read and Finished.
- Long-press deletion with confirmation.
- Default, Newest and Longest sorting.
- Sorting uses a copy and preserves the original order.

## Week 7 - List-to-Detail Navigation

- About screen linked from the home header.
- Dynamic book details route: `/book/[id]`.
- Tap a book card to open its details.
- Book title displayed in the navigation header.
- Scrollable cover, author, status, page count, date and description.
- Missing IDs display a Book not found message.
- Unknown paths display a Page not found screen.
- Back to the list button supports directly opened details.
- Typed routes enabled.

## Week 8 - Tabs and a Modal

- Library and Stats native tabs with labels and platform icons.
- Each tab has its own themed Stack.
- Book details remain inside the Library tab.
- Switching tabs preserves the Library navigation state.
- Stats displays book totals, reading statuses and total pages.
- Stats links to the longest book's details.
- Add Book modal opens from the Library header.
- Cancel and Done close the modal.
- Initial routes prepare the list or tabs beneath directly opened screens.
- Web tabs render after mounting to avoid the observed hydration warning.

## Week 9 - Create and Edit Forms

### Book Form Plan

| Field | Input | Keyboard | Validation |
| --- | --- | --- | --- |
| Title | Text | Default | Required; cannot contain only spaces |
| Author | Text | Default | Required; cannot contain only spaces |
| Pages | Number | Decimal pad | Required; must be a positive whole number |
| Reading status | Choice chips | None | Select Currently Reading, Want to Read or Finished |
| Add description | Switch | None | Off by default; shows the description field when enabled |
| Description | Multiline text | Default | Optional; hidden when the switch is off |

The ID and date added are generated automatically.
The cover uses a default image until device image selection is implemented.
The same form will be used to create and edit books.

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
├── new-book - Modal
└── +not-found
```

Route groups do not change public addresses:

- `/` - Library
- `/book/1` - Details for book 1
- `/stats` - Reading statistics
- `/about` - About MyShelf
- `/new-book` - Add Book modal

## Project Structure

- `src/app/_layout.tsx` - Root Stack, navigation theme and modal registration.
- `src/app/(tabs)/_layout.tsx` - Library and Stats native tabs.
- `src/app/(tabs)/(library)/_layout.tsx` - Library Stack and header links.
- `src/app/(tabs)/(library)/index.tsx` - Book list, filters, sorting and deletion.
- `src/app/(tabs)/(library)/book/[id].tsx` - Dynamic book details and return button.
- `src/app/(tabs)/stats/_layout.tsx` - Stats Stack.
- `src/app/(tabs)/stats/index.tsx` - Statistics from sample books.
- `src/app/new-book.tsx` - Add Book modal.
- `src/app/about.tsx` - App description.
- `src/app/+not-found.tsx` - Unknown-address screen.
- `src/types.ts` - Shared Book type.
- `src/data/books.ts` - Five sample books.
- `src/data/api.ts` - Simulated loading and book lookup by ID.
- `src/components/BookCard.tsx` - Reusable interactive book card.
- `src/components/BookDetails.tsx` - Reusable book details.
- `src/components/EmptyState.tsx` - Empty-state messages.
- `src/components/FilterChip.tsx` - Filter and sort buttons.
- `src/components/shelf-screen.tsx` - Scrollable screen container.
- `src/constants/theme.ts` - Colours and design scales.
- `src/hooks/use-theme.ts` - Light and dark theme selection.
- `src/hooks/use-header-options.ts` - Shared themed header options.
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

- Books are sample data, not stored in a backend.
- Deletion changes only the Library screen's local state.
- Refreshing or reloading restores the sample books.
- Stats uses the original sample collection and does not reflect local deletions.
- Dates and page counts are sample values.
- Cover images load from Open Library and require internet access.
- The header Add link opens a modal preview. The form will be added in Week 9.
- The bottom Add Book control remains a static preview.
- Accounts, persistent storage and device image selection are planned for later milestones.

## Manual Checks

### List and Theme

- Switch between light and dark mode.
- Resize the browser to check one, two and three columns.
- Increase text size and check wrapping.
- Scroll to the bottom and check content visibility.
- Check reading-status filters and sorting.
- Check empty, loading, error and retry states.
- Pull down on the phone to refresh.
- Long-press a book and test Cancel and Delete.

### Navigation and Modal

- Open a book from Library and return to the list.
- Switch to Stats while details are open, then return to Library.
- Tap the selected Library tab to return from details to the list.
- Open the longest book from Stats.
- Open Add from the Library header.
- Close the modal with Cancel and Done.
- On iOS, close the modal by swiping down.
- Open `/book/1` directly in a new browser tab and return to the list.
- Open `/new-book` directly and close it to the tabs.
- Check an unknown book ID and an unknown address.

## Code Checks

Run these commands from the project folder:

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

- `View` and `Text` build the screen content.
- `StyleSheet.create` defines reusable styles.
- `useTheme` selects colours for light or dark mode.
- `useState` stores local books, filters, sorting and loading state.
- `useEffect` loads sample books and detects when web tabs have mounted.
- `FlatList` displays the collection efficiently.
- `ScrollView` keeps details and other content scrollable.
- `filter` selects books or removes a book from local state.
- `reduce` calculates totals.
- `sort` orders a copied array.
- `useWindowDimensions` selects the number of columns.
- `useSyncExternalStore` keeps the initial web layout consistent before adapting to browser width.
- `onLayout` measures the available width for cards.
- `SafeAreaView` and safe area insets protect content from system bars.
- `Alert.alert` asks for confirmation before deletion.
- `NativeTabs` provides Library and Stats tabs.
- `Stack` manages screens inside each tab and above the tabs.
- `Link` and `router.push` open routes.
- `useLocalSearchParams` reads the book ID from the address.
- `unstable_settings.initialRouteName` sets the screen beneath a directly opened route.
- `router.canGoBack` checks whether returning through navigation history is possible.
- `router.replace('/')` provides a fallback when there is no navigation history.

## Feature Checklist

- [x] Five sample books with TypeScript types
- [x] Reusable book cards and details
- [x] Light and dark themes
- [x] Responsive list layout
- [x] Empty, loading and error states
- [x] Retry and pull-to-refresh
- [x] Reading-status filters
- [x] Local deletion with confirmation
- [x] Sorting by date added and page count
- [x] Dynamic list-to-detail navigation
- [x] About screen
- [x] Missing-book and unknown-address handling
- [x] Library and Stats native tabs
- [x] Separate themed Stack in each tab
- [x] Reading statistics from sample data
- [x] Link from Stats to book details
- [x] Add Book modal with Cancel and Done
- [x] Initial routes for direct links
- [ ] Add and edit books with validation
- [ ] Shared state with Context or Zustand
- [ ] Local persistence
- [ ] Supabase login and book storage
- [ ] Select cover images from the device
- [ ] Android APK with app icon and splash screen