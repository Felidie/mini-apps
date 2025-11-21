import './Search.css';
import { useEffect, useState, useMemo } from 'react';

const Search = () => {
      console.log("Компонент Search ререндерится!");

    const [data, setData] = useState([]);
    const [searchTerm, setSearchTerm ] = useState('');
    const [theme, setTheme] = useState('light');


    useEffect (() => {
        fetch('https://jsonplaceholder.typicode.com/users')
                .then(response => response.json())
                .then(
                   res => {setData(res)}
                )
    },[]);

    const filter = (e) => {
        setSearchTerm(e.target.value)

    };

    const filterData = useMemo(() =>{
        console.log("useMemo")
        return data.filter(data => 
        data.name.toLowerCase().includes(searchTerm.toLowerCase()))

    },[data, searchTerm])


    const renderList = () => {
       
        const names = filterData?.map((item) => {
            return (
                <li className="li_name"
                    key={item.id}>
                        {item.name}
                </li>
            )
        })
        return (
            <ul>
                {names}
            </ul>
        )


    }

    const names = renderList();

    return (
        
        <>
            <div className="search-box-container">
                <div className="search-box">
                    <input
                    type="text"
                    placeholder="Поиск..."
                    className="search-input"
                    onChange={filter}
                    />
                    <button type="button" className="search-button">
                    Найти
                    </button>
                     <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
          Сменить тему ({theme})</button>

                </div>
        </div>
        {names}
        
        </>

    )
}

export default Search;