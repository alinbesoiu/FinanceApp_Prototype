import React from "react";
import { ListGroup,Table,Button } from "react-bootstrap";
import { List } from "react-bootstrap-icons";
import { useNavigate } from "react-router-dom";
import { useEffect,useState } from "react";
import {FileSaver,saveAs} from "file-saver";
import JSZip from 'jszip';
import { PlusCircleDotted,DashCircleDotted,Send,House,FileEarmarkArrowDown,FileZip } from "react-bootstrap-icons";

function Home(props){
    const [entered,setEntered]=useState(false);
    const grouped=Object.groupBy(props.cart_redux,cat=>cat.category);
    const [categorized,setCategorized]=useState([]);
    let navigate=useNavigate();
    const zip=new JSZip();

    /*
        PImp it stylishly, use SASS css library.
        Use animations.
        Look into file downloads to download to a folder.
        Maybe add a self impport json or xml file and parse the data (xls)
        Parse thought data to add up the total sum per category, group them together.
        YOu can do this in a second json dataset so if 16oz gloves (boxing) and mouthpiece (boxing) added total sums to boxing category
    */
    useEffect(()=>{
        if(props.cart_redux.length>0){
            setEntered(true);
        }
    },[props.cart_redux])
    function handleDownload(){
        var data=props.cart_redux;
        var fileName="data.json"
        var filetoSave=new Blob([JSON.stringify(data)],{
            type:'application/json'
        });
        saveAs(filetoSave,fileName);
    }
    function handleZip(){
        var data=JSON.stringify(props.cart_redux);
        zip.file("data.json",data);
        zip.generateAsync({type:'blob'}).then(function(content){
            saveAs(content,"trial.zip");
        })
    }
    return(
        <>
            <h1 className="d-flex justify-content-center align-items-center" style={{fontFamily:'cursive'}}><i>HOMEPAGE</i></h1>
            <nav>
                <div className="container" style={{display:'flex',flexDirection:'row'}}>
                    <div className='d-flex justify-content-center align-items-center' style={{flex:1}}>
                        <Button onClick={()=>navigate("/")} style={{backgroundColor:"white",border:'none'}}><House style={{backgroundColor:"black",height:'35px',width:'35px',borderRadius:'5px'}}/></Button>
                    </div>
                    <div className='d-flex justify-content-center align-items-center'style={{flex:1}}>
                        <Button onClick={()=>navigate("/Add")} style={{backgroundColor:'white',border:'none'}}><PlusCircleDotted style={{backgroundColor:"black",height:'35px',width:'35px',borderRadius:'5px'}}/></Button>
                    </div>
                    <div className='d-flex justify-content-center align-items-center' style={{flex:1}}>
                        <Button onClick={()=>navigate("/Remove")} style={{backgroundColor:'white',border:'none'}}><DashCircleDotted style={{backgroundColor:'black',height:'35px',width:'35px',borderRadius:'5px'}}/></Button>
                    </div>
                </div>
            </nav>
            <div className="container">
                <h2 className="d-flex justify-content-center align-items-center" style={{fontFamily:'cursive'}}><i>Spendings Distribution Excel Style</i></h2>
                <Table striped bordered hover size="sm">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Price</th>
                            <th>Category</th>
                            <th>% of Spendings</th>
                        </tr>
                    </thead>
                    <tbody>
                        {props.cart_redux.map((item,index)=>{
                            return <tr key={index}>
                                <td>{item.name}</td>
                                <td>{item.price}</td>
                                <td>{item.category}</td>
                                <td>{Math.round((parseFloat(item.price)/parseFloat(props.itemsTotal))*100)}</td>
                            </tr>
                        })}
                    </tbody>
                </Table>
            </div>
            
            {entered?
                <div className="d-flex justify-content-center align-items-center gap-2">
                    <Button onClick={handleDownload} style={{backgroundColor:'transparent',borderColor:'black'}}><span style={{color:'black'}}>JSON:</span> <FileEarmarkArrowDown style={{backgroundColor:'black',height:'25px',width:'25px',borderRadius:'5px'}}/></Button>
                    <Button onClick={handleZip} style={{backgroundColor:"transparent",borderColor:'black'}}><span style={{color:'black'}}>ZIP:</span> <FileZip style={{backgroundColor:'black',height:'25px',width:'25px',borderRadius:'5px'}}/></Button>
                </div>
                
                :
                <h1 className="d-flex justify-content-center align-items-center" style={{fontFamily:'cursive'}}><i>Waiting for files...</i></h1>
            }
            <br/>
            <p className="d-flex justify-content-center align-items-center"><i>The current total price of all items: <span><b>{props.formatter.format(props.itemsTotal)}</b></span></i></p>
            <p className="d-flex justify-content-center align-items-center"><i>The current number of items in the database: <span><b>{props.cart_redux.length}</b></span></i></p>
        </>
    )
}

export default Home;