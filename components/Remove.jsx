import React from "react";
import { useNavigate } from "react-router-dom";
import { Button, ListGroup } from "react-bootstrap";
import { PlusCircleDotted,DashCircleDotted,Send,House,Trash2 } from "react-bootstrap-icons";


function Remove(props){
    let navigate=useNavigate();
    return(
        <>
            <h1 className="d-flex justify-content-center align-items-center" style={{fontFamily:'cursive'}}><i>REMOVE ANY ITEMS</i></h1>
            <div className="container" style={{display:'flex',flexDirection:'row'}}>
                <div className="d-flex justify-content-center align-items-center" style={{flex:1}}>
                    <Button onClick={()=>navigate("/")} style={{backgroundColor:"white",border:'none'}}><House style={{backgroundColor:'black',height:'35px',width:'35px',borderRadius:'5px'}}/></Button>
                </div>
                <div className='d-flex justify-content-center align-items-center' style={{flex:1}}>
                    <Button onClick={()=>navigate("/Add")} style={{backgroundColor:'white',border:'none'}}><PlusCircleDotted style={{backgroundColor:"black",height:'35px',width:'35px',borderRadius:'5px'}}/></Button>
                </div>
                <div className='d-flex justify-content-center align-items-center' style={{flex:1}}>
                    <Button onClick={()=>navigate("/Remove")} style={{backgroundColor:'white',border:'none'}}><DashCircleDotted style={{backgroundColor:"black",height:'35px',width:'35px',borderRadius:'5px'}}/></Button>
                </div>
            </div>
            <div className="container">
                <ListGroup variant="flush">
                    {props.cart_redux.map((item,index)=>{
                        return <ListGroup.Item key={index}>{item.name}<Button className="btn btn-primary" onClick={()=>props.dispatch(props.removeItem(index))} style={{backgroundColor:'white',border:'none'}}><Trash2 style={{backgroundColor:'black',height:'25px',width:'25px',borderRadius:'2px'}}/></Button></ListGroup.Item>
                    })}
                </ListGroup>
            </div>
            <p className="d-flex justify-content-center align-items-center"><i>The current total price of all items: <span><b>{props.formatter.format(props.itemsTotal)}</b></span></i></p>
            <p className="d-flex justify-content-center align-items-center"><i>The current number of items in the database: <span><b>{props.cart_redux.length}</b></span></i></p>
        </>
    )
}

export default Remove