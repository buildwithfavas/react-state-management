import { observer } from 'mobx-react-lite'
import { counterStore } from './store'

const Component3 = observer(() => {
    return (
        <div>
            <button onClick={() => counterStore.increment()}>+</button>
            <hr></hr>
            {counterStore.count}
            <hr></hr>
            <button onClick={() => counterStore.decrement()}>-</button>
            <button onClick={() => counterStore.reset()}>reset</button>
        </div>
    )
});

export default Component3;