import React from "react";
import ReactDOM from "react-dom/client";
import { HydratedRouter } from "react-router/dom";

import './app.css';

async function enableMocking() {
    if (process.env.NODE_ENV === "development") {
        const { worker } = await import("../mocks/browser");

        return worker.start();
    }
}
enableMocking().then(() => {
    ReactDOM.hydrateRoot(
        document,
        <React.StrictMode>
            <HydratedRouter />
        </React.StrictMode>,
    );

});

