// Import Depndencies
import { isRouteErrorResponse, useRouteError } from "react-router";
import { lazy } from "react";

// Local Imports
import { Loadable } from "@/components/shared/Loadable";

// ----------------------------------------------------------------------

const app = {
  401: lazy(() => import("./401")),
  404: lazy(() => import("./404")),
  429: lazy(() => import("./429")),
  500: lazy(() => import("./500")),
};

function RootErrorBoundary() {
  const error = useRouteError();

  if (
    isRouteErrorResponse(error) &&
    Object.keys(app).includes(error.status.toString())
  ) {
    const Component = Loadable(app[error.status as keyof typeof app]);
    return <Component />;
  }

  const errorMessage = error instanceof Error ? error.message : String(error);
  const errorStack = error instanceof Error ? error.stack : '';

  return (
    <div className="flex h-screen w-screen flex-col items-center justify-center bg-red-50 p-6">
      <div className="mx-auto max-w-2xl text-left bg-white p-6 rounded-lg shadow-md border border-red-200">
        <h1 className="text-xl font-bold text-red-700 mb-2">Application Error Boundary Caught Exception:</h1>
        <p className="text-sm font-semibold text-gray-800 mb-4">{errorMessage}</p>
        {errorStack && (
          <pre className="text-xs bg-gray-100 p-4 rounded-md overflow-auto max-h-96 text-gray-600 font-mono">
            {errorStack}
          </pre>
        )}
      </div>
    </div>
  );
}

export default RootErrorBoundary;
