import Counter1 from "./components/Counter1";
import Counter2 from "./components/Counter2";
import { Provider } from "./react-redux";
import store from "./store";

function App() {
    return (
        <Provider store={store}>
            <div>
                <Counter1 />
                <Counter2 />
            </div>
        </Provider>
    )
}

export default App
