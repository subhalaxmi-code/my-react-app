import React from 'react';
function Pagination({totalPages, currentPage, onPageChange}) {
    const pages= Array.from({length: totalPages}, (_, i) => i + 1);
return (
        <div>
            {pages.map(page => (
               <button key={page} onClick={() => onPageChange(page)}
               style={{pading: '5px 10px', backgroundColor: page=== currentPage ? 'blue' : 'white',
                color: page=== currentPage ? 'white' : 'black', border: 'none', cursor: 'pointer',
               }}>{page}</button> 
            ))}
        </div>
    );

}
export default Pagination;