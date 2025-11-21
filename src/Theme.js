import {useState, useEffect} from 'react'
import './Theme.css';


const Theme = () =>{
//    const [theme, setTheme] = useState(()=> {
//         const saved = localStorage.getItem('theme');
//         console.log('Ленивая иниц-я')
//         return saved === 'dark'; // false

//    });



//     const [theme, setTheme] = useState();

//    useEffect (()=> {
//         const saved = localStorage.getItem('theme');
//         setTheme(saved === theme)
//    }, [])

    // const onChangeTheme = () => {
    //     setTheme(!theme);
    //     console.log('Меняем значение флага')
    // }

    // useEffect (() => {
    //     const color = theme ? 'dark' : 'light';
        
    //     localStorage.setItem('theme', `${color}`);
    //      console.log('записывам в сторадж значение темы')
    // }, [theme])

    const useChangeTheme = () => {
        const [theme, setTheme] = useState(()=> {
        const saved = localStorage.getItem('theme');
        return saved === 'dark'; // false
        })

        const onChangeTheme = () => {
        setTheme(!theme);
        console.log('Меняем значение флага')
        }

        useEffect (() => {
        const color = theme ? 'dark' : 'light';
        
        localStorage.setItem('theme', `${color}`);
        console.log('записывам в сторадж значение темы')
         }, [theme])

        return [theme, onChangeTheme]

    }

     const [theme, toggleTheme] = useChangeTheme();
   

    const bodyColor = theme ? 'theme-dark' : 'theme-light';
    const btnColor = theme ? 'theme-dark-btn' : 'theme-light-btn';

    return (
        <div className={`${bodyColor}`}>
            <button className= {`${btnColor}`}
                onClick = {()=>toggleTheme()}>
            Change theme
            </button>
        </div>
    )
}

export default Theme;