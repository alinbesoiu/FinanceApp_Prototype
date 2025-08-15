import { useState,useEffect } from "react";
import { ListGroup,Card, Table,Button } from "react-bootstrap";
import { List } from "react-bootstrap-icons";
import {Chart as ChartJS} from 'chart.js/auto';
import {Bar, Pie, PolarArea} from 'react-chartjs-2';
import { useNavigate } from "react-router-dom";
import { PlusCircleDotted,DashCircleDotted,Send,House } from "react-bootstrap-icons";


function Add(props){
    const [name,setName]=useState("");
    const [price,setPrice]=useState(0);
    const [category,setCategory]=useState("");
    const [entered,setEntered]=useState(false);
    const [total,setTotal]=useState(0);
    const [allPrices,setallPrices]=useState([]);
    const [colors,setColors]=useState([]);
    const [colMade,setColMade]=useState(false);
    const [itemsTotal,setItemsTotal]=useState(0);
    const grouped=Object.groupBy(props.cart_redux,item=>item.category);
    const [categorized,setCategorized]=useState([]);
    const trial=[]
    let navigate=useNavigate();
    /*
        Look up Object.entries and foreach loop cause everything else is nuking my system.
        It's giving the compiler epilepsie, also try to implement not on useEffect but maybe in the submit fuunction
    
    */
    useEffect(()=>{
        if(props.cart_redux.length>0){
            setEntered(true);
        }
    },[props.cart_redux])
    useEffect(()=>{
        var h=10;
        for(var group in grouped){
            grouped[group].map((item,index)=>{
                trial.push({"name":item.name,"total":item.price});
            })
        }
        console.log(trial);
    })
    
    function onSubmit(e){
        e.preventDefault();
        var temp_price=0;
        const temp={
            "name":name,
            "price":price,
            "category":category
        }
        props.dispatch(props.addItem(temp));
        document.getElementById("name").value="";
        document.getElementById("price").value="";
        document.getElementById("category").value="";
        setEntered(true);
    }
    /*
        Add the remove action to dispatch, afterwards fucking use the ChartJS React Library the index homepage show show the Pie chart and the table
    */

    return(
        <>
            <h1 className="d-flex justify-content-center align-items-center" style={{fontFamily:"cursive"}}><i>FORM TO ADD SPENDINGS</i></h1>
            <nav>
                <div className="container" style={{display:'flex',flexDirection:'row'}}>
                    <div className="home" style={{display:'flex',flex:1,justifyContent:'center',alignItems:'center'}}>
                        <Button onClick={()=>navigate("/")} style={{backgroundColor:'white',border:'none'}}><House style={{backgroundColor:"black",height:'35px',width:'35px',borderRadius:'5px'}}/></Button>
                    </div>
                    <div className="add" style={{display:'flex',flex:1,justifyContent:'center',alignItems:'center'}}>
                        <Button onClick={()=>navigate("/add")} style={{backgroundColor:'white',border:'none'}}><PlusCircleDotted style={{backgroundColor:'black',height:'35px',width:"35px",borderRadius:'5px'}}/></Button>
                    </div>
                    <div className="minus" style={{display:'flex',flex:1,justifyContent:'center',alignItems:'center'}}>
                        <Button onClick={()=>navigate("/remove")} style={{backgroundColor:'white',border:'none'}}><DashCircleDotted style={{backgroundColor:"black",height:'35px',width:"35px",borderRadius:'5px'}} /></Button>
                    </div>
                </div>
            </nav>
            <form className='d-flex justify-content-center align-items-center gap-2'>
                <label style={{font:'cursive'}}><i>Enter item name: </i></label>
                <input type="text" onChange={(e)=>setName(e.target.value)} id="name" />
                <label style={{font:'cursive'}}><i>Enter the price: </i></label>
                <input type="number" min={0} onChange={(e)=>setPrice(e.target.value)} id="price" />
                <label style={{font:'cursive'}}><i>Enter the category: </i></label>
                <input type="text" onChange={(e)=>setCategory(e.target.value)} id="category"/>
                <button className="btn btn-primary" onClick={(e)=>onSubmit(e)} style={{backgroundColor:'white',border:'none'}}><Send style={{backgroundColor:'black', height:'25px',width:'25px',borderRadius:'2px'}}/></button>
            </form>
            {entered ?
                <div className="container">
                    <Table striped bordered hover size="sm">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Price</th>
                            <th>Category</th>
                        </tr>
                    </thead>
                    <tbody>
                        {props.cart_redux.map((item,index)=>{
                            return <tr key={index}>
                                <td>{item.name}</td>
                                <td>{item.price}</td>
                                <td>{item.category}</td>
                            </tr>
                        })}
                    </tbody>
                </Table>
                </div>
            : <h1 className='d-flex justify-content-center align-items-center' style={{fontFamily:'cursive'}}><i>Waiting on items...</i></h1>}
            
            <div className="container">
                <h1 className="d-flex justify-content-center align-items-center" style={{fontFamily:'cursive'}}><i>Bar and Pie Plot Showing Spendings Distribution</i></h1>
                <div className="flex-1" style={{display:'flex',flex:1,height:'600px',justifyContent:'center',alignItems:'center'}}>  
                <Bar 
                 data={{
                    labels:props.cart_redux.map((item)=>item.category),
                    datasets:[
                        {
                            label:"Price",
                            data:props.cart_redux.map((item)=>item.price),
                            backgroundColor:[
                                'rgba(255,99,132,0.5)',
                                'rgba(54,162,235,0.5)',
                                'rgba(255,206,86,0.5)',
                                'rgba(75,192,192,0.5)',
                                'rgba(153,102,255,0.5)',
                                'rgba(255,159,64,0.5)'
                            ]
                        }
                    ]
                 }}
                />
            
                </div>
                <div className="flex-2" style={{display:'flex',flex:1,height:'600px',justifyContent:'center',alignItems:'center'}}>
                  <Pie 
                    data={{
                        labels:props.cart_redux.map((item)=>item.category),
                        datasets:[
                            {
                                label:"Spendings",
                                data:props.cart_redux.map((item)=>item.price),
                                backgroundColor:[
                                    'rgba(255,99,132,0.5)',
                                    'rgba(54,162,235,0.5)',
                                    'rgba(255,206,86,0.5)',
                                    'rgba(75,192,192,0.5)',
                                    'rgba(153,102,255,0.5)',
                                    'rgba(255,159,64,0.5)'
                                ]
                            }
                        ]
                    }}
                  />
                </div>
                <br />
                <p className="d-flex justify-content-center align-items-center"><i>The current total price of all items: <span><b>{props.formatter.format(props.itemsTotal)}</b></span></i></p>
                <p className="d-flex justify-content-center align-items-center"><i>The current number of items in the database: <span><b>{props.cart_redux.length}</b></span></i></p>
            </div>
        </>
    )
}

export default Add;