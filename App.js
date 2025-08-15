import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Home from './components/Home';
import Add from './components/Add';
import Remove from './components/Remove';
import { useState,useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem,removeItem } from './cartCounters';

function App() {
  const cart_redux=useSelector((state)=>state.item.items);
  const dispatch=useDispatch();
  const [itemsTotal,setItemsTotal]=useState(0);
  const formatter=new Intl.NumberFormat('en-US',{
    style:'currency',
    currency:'USD'
  });

  useEffect(()=>{
    let temp_price=0;
    cart_redux.map((item,index)=>{
      temp_price=temp_price+parseFloat(item.price);
    })
    setItemsTotal(temp_price);
  },[cart_redux])
  
  useEffect(()=>{
    console.log(cart_redux)
  },[cart_redux]);

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route index element={<Home cart_redux={cart_redux} itemsTotal={itemsTotal} formatter={formatter}/>} />
          <Route path="add" element={<Add addItem={addItem} removeItem={removeItem} cart_redux={cart_redux} dispatch={dispatch} itemsTotal={itemsTotal} formatter={formatter}/>} />
          <Route path="remove" element={<Remove removeItem={removeItem} cart_redux={cart_redux} dispatch={dispatch} itemsTotal={itemsTotal} formatter={formatter}/>}/>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
