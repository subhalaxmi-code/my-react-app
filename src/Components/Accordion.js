import React, {useState} from 'react';
function Accordion({title, content}) {
    const [isOpen, setIsOpen] = useState(false);

    return(
        <>
            <div onClick={() => setIsOpen(!isOpen)}>
             <strong>{title}</strong>{isOpen ? '-': '+'}
            </div>
            {isOpen && <div>{content}</div>}
        </>
    );
}
export default Accordion;