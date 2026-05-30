# Architectural Decision Record

## Component API design

_why you chose this pattern and what trade-offs you
considered._

The compound component pattern gives the UI flexibility. 
The consuming component controls the layout and can insert additional content or components that can access the Context. 
State exists in the Context, avoiding prop drilling to deeply nested components.

The alternative involves a fully data-driven approach where `<SignUpSheet>` renders everything internally.
It would be simpler to consume but less flexible.
Any UI change would require updating the component itself, with careful consideration of how it impacts existing use cases. 
It also concentrates more logic in a single component, reducing predictability and making testing more difficult.

## State Management

_what approach you used and why. When would you choose differently at scale?_

For this project, a complex state management solution was not necessary as it has no routing or API endpoints to fetch data from.

Context plus `useReducer` offered the simplest way to control the flow of data and logic from the top down.
The Context API along with the reducer hook allows us to iterate and expand as needed, and makes it easy to test.

useReducer also makes state transitions explicit. `SIGN_UP` and `CANCEL` are named actions rather than scattered setState calls, making the logic easier to follow and test.
The `dispatch` mechanism allows any context consumer to trigger updates without having to pass `setState` functions down through props.

### _What should change at scale_

In a production environment where data would be fetched via API, I would recommend using a library such as `RTK-Query` from Redux-Toolkit. That is the recommended approach from the Redux maintainers as of 2024.

`RTK-Query` would allow us to fetch data from the endpoint and cache it during the user session, so there is no need to request it again, unless some action taken by the user necessitates a re-fetch.

In a production environment, the current user's request to sign up would be sent to the API and stored with the rest of the signup sheet's data. The RTK cache would need to be updated after the user takes such an action.

Periodic refreshes or a websocket for real-time updates may be needed to also see when other users interact.

## Theming Strategy

_how tokens are structured, how themes are applied, and
how this would extend to a full design system._

Theming is defined using CSS custom properties in `tokens.css`.
Tokens are defined with the naming convention `--{category}-{component}-{variant}`. _(`--color-text-primary`, for example)_
The default theme is "light", so all tokens are defined globally or under that theme, then they can be overridden in other themes, like "dark".

Toggling "light" and "dark" is handled by a toggle button in the interface.
`ThemeContext` handles the logic and `ThemeProvider` is wrapped around the entire app.
The theme is updated in the UI via a `data-theme` attribute on the document object.

Any component can also override these custom properties if needed, by explicitly setting them.

An alternative might be a CSS-in-JS solution, but that puts a lot of the styles inside the javascript, which can get hard to manage and violates principles of "Separation of Concerns".

A utility-driven library like Tailwind is another alternative, but requires knowledge of how that library works, can lead to overuse of css classnames in components.

## What You'd Change

_if this were going into a production design system used
by 2+ teams, what would you architect differently?_

- Components would be packaged and versioned so they can be imported into other projects as a shared dependency, rather than copied. 
- Storybook would be implemented for component documentation and visual testing.
- The current pluralization utility uses `Intl.PluralRules` which handles basic cases but not irregular words with no plural form _("fish", "sheep")_ or irregular plurals _("person" → "people")_. 
  - A more robust solution like the `pluralize` npm package would be recommended for production.
- For theming, a more robust token pipeline like Style Dictionary could generate tokens from a single source of truth, keeping design and code in sync.

# More Details

Additional Decisions can be found in [./ADR_Expanded.md](ADR_Expanded.md)

That covers topics including the pacakge manager, CI/CD, testing, among other things.
