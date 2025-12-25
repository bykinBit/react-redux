import React from "react";
export const ReactReduxContext = React.createContext<{ store: any } | null>(null);
export default ReactReduxContext;