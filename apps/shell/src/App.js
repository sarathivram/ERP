import React, { lazy, Suspense } from "react";

const HRApp = lazy(() => import("mfe_hr/HRApp"));

const App = () => {
    return (
        <div>
            <h1>ERP Shell Application</h1>

            <Suspense fallback={<div>Loading...</div>}>
                <HRApp />
            </Suspense>
        </div>
    );
};

export default App;