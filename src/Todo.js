import { nanoid } from 'nanoid';
import './Todo.css';
import { useState, useEffect } from 'react';


const Todo = () => {

    const [state, setState] = useState(() => {

        const saved = localStorage.getItem('tasks')
        const obj =  {personal : [
                    {id: 'task-1', text: 'Сходить в магазин', completed: false }
                    ],
                    working: [
                    {id: 'task-2', text: 'Написать отчёт', completed: false }
                    ]}
        
        if (saved) {
            try {
                const obj = JSON.parse(saved);
                return obj
            }
            catch (e) {
                return   obj
            }
        }
        return obj;
    })   

    const [inputValue, setInputValue] = useState('');

    useEffect (() => {
         console.log('Сохраняю в localStorage:', state);
        localStorage.setItem('tasks', JSON.stringify(state) )
    }, [state])


    const tasksRender = (category, task) => {
      const res = task.map((item) => {
            return(
                    <li key={item.id}><label><input type="checkbox" checked={item.completed} onChange={(e) => handleCheckboxChange(category, item.id, e.target.checked)} /> {item.text}</label></li>
            )
        })
        return res;
    }

    const handleCheckboxChange = (category, taskId, isChecked) => {
        setState( prev => ({
            ...prev,
            [category]: prev[category].map(obj => 
                obj.id === taskId ? {...obj, completed: isChecked} : obj
            )
        }))
    }

    const addNewTaskPersonal = () => {
        if (inputValue === "") return

        setState ( prev => ({
                ...prev,
               personal: [...prev.personal, {id: nanoid(), text: inputValue, completed: false }]
        }))

        setInputValue('');
    }

    
    const addNewTaskWorking = () => {
        if (inputValue === "") return;

        setState ( prev => ({
                ...prev,
               working: [...prev.working, {id: nanoid(), text: inputValue, completed: false }]
        }));

        setInputValue('');
    }

    // const onDelete = (category) => {
    //         setState( prev => ({
    //         ...prev,
    //         [category]: prev[category].filter(obj => 
    //             obj.completed === false
    //         )
    //     }))
    // }

        const onDelete = () => {
            const isTaskCompleted = (item) => !item.completed
                setState( prev => ({
                ...prev,
                personal: prev.personal.filter(isTaskCompleted),
                working: prev.working.filter(isTaskCompleted)
        }))
    }

    const personal = tasksRender('personal', state.personal);
    const working = tasksRender('working',state.working);


    return (
        <div className='todo_wrapper'>
            <input className='todo_input' placeholder='Что нужно сделать?' value={inputValue} onChange={(e)=> setInputValue(e.target.value)}/>
                <div className='todo_category_buttons'>
                    <button className='btn_category' name="personal"
                            onClick={addNewTaskPersonal}>Личное</button>
                    <button className='btn_category' name="working"
                            onClick={addNewTaskWorking}>Работа</button>
                </div>
                
               <div className='todo_categories'>
                    <div className='todo_category' data-name='personal'>
                        <ul>
                        {personal}
                        </ul>
                    </div>
                    <div className='todo_category' data-name='working'>
                        <ul>
                        {working}
                        </ul>
                    </div>
                </div>

                <button className='btn-delete'
                        onClick={onDelete}>Удалить</button>
        </div>
    )
}

export default Todo;
