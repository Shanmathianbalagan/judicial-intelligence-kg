# Judicial Intelligence Knowledge Graph - Frontend

## 1. Folder Structure

```text
judicial intellegence kg/
  public/
  src/
    components/
      SearchComponent.jsx
      ResultsComponent.jsx
      GraphComponent.jsx
    services/
      apiService.js
    App.jsx
    main.jsx
    index.css
    sampleSearchResponse.json
    sampleGraphResponse.json
  index.html
  package.json
  postcss.config.cjs
  tailwind.config.js
  vite.config.js
```

## 2. Setup Steps

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start development server:
   ```bash
   npm run dev
   ```
3. Make sure your FastAPI backend is running at:
   ```text
   http://127.0.0.1:8000
   ```

## 3. Component Explanation

### SearchComponent
- Takes user input (keyword)
- Calls `onSearch(query)` when Search button is clicked

### ResultsComponent
- Shows case results in a table
- Allows selecting one case via radio button

### GraphComponent
- Uses `react-force-graph-2d`
- Draws nodes (case, judge, law) and edges (CITES, DECIDED_BY, APPLIES)
- Supports drag, zoom, and click/hover labels

### ApiService
- `searchCases(query)` -> `GET /cases/search?q=<query>`
- `getCaseGraph(caseId)` -> `GET /cases/{caseId}/graph`

## 4. JSON Handling in Frontend

In `App.jsx`, API responses are normalized:

```js
const normalizeGraphResponse = (responseData) => {
  return {
    caseDetails: responseData.case_details || null,
    nodes: responseData.nodes || [],
    edges: responseData.edges || []
  };
};
```

This keeps UI stable even when some fields are missing.

## 5. State Flow (React Hooks)

- `cases`: stores search results list
- `selectedCaseId`: stores selected case
- `graphData`: stores nodes + edges for visualization
- `searchLoading`, `visualizeLoading`: loading states
- `errorMessage`: user-friendly error display

When state updates, React automatically re-renders the UI.

## 6. Why this architecture is scalable

- Clear separation: Search, Results, Graph
- API logic is isolated in one service file
- Components are reusable and easy to test
- You can later add filters, pagination, and advanced graph controls without rewriting everything

project demo link :
https://www.linkedin.com/posts/sri-shanmathi-anbalagan_benchmark-artificialintelligence-fullstackdevelopment-activity-7435736381756317696-9y-u?utm_medium=ios_app&rcm=ACoAAEtB3lgBloV0rK06v9f0fitbo_wmbRvoo6M&utm_source=social_share_send&utm_campaign=share_via
