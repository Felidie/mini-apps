import './Form.css';
import { useState } from 'react';

const Form = () => {

    const [state, setstate] = useState ({
            values: {
                name: '',
                email: '',
        },
            errors: {
                name: '',
                email: ''
            }
        }
    ) 

    const changeState = (e) => {
    
    let field = e.target.name;
    let value = e.target.value;
    let error = "";

    if (field === 'name') {
        error = value.length < 2 ? "Имя слишком короткое" : "";
    }

    if (field === 'email') {
        error = !value.includes('@') ? "Введите корректный email" : "";
    }

    setstate ({
        ...state,
            values: {
                ...state.values,
                [field]: value
            },
            errors: {
                ...state.errors,
                [field]: error
            }
        
    })
    } 
    
    // console.log(state.values.name)
    // console.log(state.values.email)

    const validateForm = () => {
        const errors = {name: "", email: ""};

        errors.name = state.values.name.length <= 2 ? "Имя слишком короткое" : "";

        errors.email = !state.values.email.includes('@') ? "Введите корректный email" : "";

        return errors;
    }

    const onHandleSubmit = () => {
        const errors = validateForm();

        const hasErrors = errors.name || errors.email;

        if (hasErrors) {
            setstate({
                ...state, errors  
            })
        } else {
            alert('Форма отправлена!')
             setstate({
                ...state, 
                values: {
                    name: '',
                    email: '' 
                },
                errors: {
                    name: '',
                    email: ''
                } 
            })
        }
    }
    

    return (
        <div className='form'>
            <input type="text" 
                    name="name"
                    className='form__input' 
                    placeholder='Введите свое имя'
                    value={state.values.name}
                    onChange={changeState}/>
                    {state.errors.name ? <div className='error'>{state.errors.name}</div>  : ""}
            <input type="text" 
                   name="email"
                   className='form__input' 
                   placeholder='Введите свой e-mail'
                   value={state.values.email}
                   onChange={changeState}/>
                   {state.errors.email ? <div className='error'>{state.errors.email}</div>  : ""}
            <button onClick={onHandleSubmit}>Отправить</button>
        </div>
    )
}

export default Form;