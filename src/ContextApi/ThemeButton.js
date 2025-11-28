import React, {useContext} from 'react';
import ThemeContext from './ThemeContext';

const ThemeButton = () => {
    const {theme, toggleTheme} = useContext(ThemeContext);

    return (
        <>
        <h2> Theme is {theme}</h2>
        <button onClick={toggleTheme}> Toggle Theme</button>
        </>
    );
}
export default ThemeButton;