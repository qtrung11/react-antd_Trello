import { RouterProvider } from "react-router";
import { mainRoute } from "./routes/main-route";

function App() {
  return (
    <>
      <RouterProvider router={mainRoute} />
    </>
  )
}

export default App;
