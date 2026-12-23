import React from 'react';

// Stand-in for the hosted-file router: renders the app unchanged.
export function FileRouter({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
