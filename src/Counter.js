import { useState, useEffect } from 'react';

import './Counter.css'

const Counter = () => {
    
    // const [counter, setCounter] = useState(() => {
    //     const num = localStorage.getItem('number');
    //     if (!num) {
    //         return 0
    //     } else {
    //         return +num
    //     }
    // });


    // useEffect (() => {
    //    localStorage.setItem('number', `${counter}`);
       

    // }, [counter])
       

    // const plusCounter = () => {
    //     setCounter(counter => counter + 1)
    // }

    // const minusCounter = () => {
    //     if (counter > 0 ) {
    //         setCounter(counter => counter - 1)
    //     }
    // }

    // const resetCounter = () => {
    //         setCounter(0)
    // }

    const useCounter = () => {
        const [counter, setCounter] = useState(() => {
        const num = localStorage.getItem('number');
        if (!num) {
            return 0
        } else {
            return +num
        }
    });


    useEffect (() => {
       localStorage.setItem('number', `${counter}`);
       

    }, [counter])
       

    const plusCounter = () => {
        setCounter(counter => counter + 1)
    }

    const minusCounter = () => {
        if (counter > 0 ) {
            setCounter(counter => counter - 1)
        }
    }

    const resetCounter = () => {
            setCounter(0)
    }

    return {
        counter,
        plus: plusCounter,
        minus: minusCounter,
        reset: resetCounter
    }
    }

    const {counter, plus, minus, reset} = useCounter();


        return (
            <>
                <div className="counter">
                    <button className="counter__btn counter__btn--minus"
                            onClick={minus}>
                            –</button>
                    <div className="counter__display" id="counter-value">{counter}</div>
                    <button className="counter__btn counter__btn--plus"
                            onClick={plus}>+</button>
                </div>
                
                <button className="counter__btn__reset"
                        onClick={reset}>Reset</button>
            </>
           
        )
}

export default Counter;