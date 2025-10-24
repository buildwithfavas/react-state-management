import Component from './redux/Component';
import { Provider } from 'react-redux';
import store from './redux/store';
import './App.css';
import Component2 from './zustand/Component2';
import Component3 from './mobx/Component3';

function App() {
  return (
    <Provider store={store}>
      <div className="App">
        <h2>Counter App By using Redux</h2>
        <Component />
      </div>


      {/* zustand not need provider */}
      <h2>Counter AppApp By using Zustand</h2>
      <Component2 />

      {/* mobx not need provider */}
      <h2>Counter AppApp By using Mobx</h2>
      <Component3 />
    </Provider>

  );
}

export default App;
