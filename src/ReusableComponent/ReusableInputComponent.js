import React from 'react';

function ReusableInputComponent({value, onChange, placeholder, type='text', style}) {
    return(
        <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={style}
        />
    );
}
export default ReusableInputComponent;