import React, { useDeferredValue, useRef, useState } from 'react'

const SearchBar = () => {
  const [text, setText] = useState("");
  const defferedText = useDeferredValue(text);

  const inputRef = useRef();


  return (
    <div className='continer mt-4'>
        <input type='text' ref={inputRef} className='form-control' placeholder='Search Products...' onChange={(e)=>setText(e.target.value)}/>
    </div>
  )
}

export default SearchBar