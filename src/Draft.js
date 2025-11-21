import './Draft.css';
import { useState } from 'react';

const Draft = () => {

    const [showInput, setShowInput] = useState(false);
    const [chosenContact, setChosenContact] = useState('');
    const [data, setData] = useState([
        {
            name: "Alex",
            id: 0,
            text: ''
        },
        {
            name: "Viki",
            id:1,
            text: ''

        },
        {
            name: "Bob",
            id: 2,
            text: ''
        }
    ])


    const onTextareaChange = (e) => {
        const text = e.target.value;

        let newObj =  data.map((item) => {
            if (chosenContact === item.id) {
                return {...item, text: text}
            } else {
                return item
            }
        })

        setData (
           newObj
        )
    }

    const renderData = () => {
        const items = data.map((item) => {
            return (
                <>
                    <button className='contact'
                            key={item.id}
                            onClick={()=>setChosenContact(item.id)}>
                            {item.name}
                    </button>
                </>
                 
            )
        })
        return items;
    }

    const contacts = renderData();

    const contact = data.find(item => item.id === chosenContact);
    const text = contact ? contact.text : '';

    return (
        <div className='draft-container'
             onClick={()=>setShowInput(true)}>
                        {contacts}
                        {showInput ? <textarea className='contact_textarea' placeholder="Напишите черновик сообщения..."
                                                    rows={4}
                                                    value={text}
                                                    onChange={onTextareaChange}>
                                      </textarea> : null}
        </div>
    )

}

export default Draft;