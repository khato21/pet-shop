import {createRoot} from "react-dom/client";
import {Provider} from "react-redux";
import {ToastContainer} from "react-toastify";

import {store} from "./store";
import App from "./App";

import "./index.css";
import "react-toastify/dist/ReactToastify.css";

createRoot(document.getElementById("root")!).render(
    <Provider store={store}>
        <App/>

        <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop
            closeOnClick
            pauseOnHover
            draggable
        />
    </Provider>,
);
