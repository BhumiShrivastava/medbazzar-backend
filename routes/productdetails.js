var express=require('express');
var router= express.Router();
var pool=require('./pool');
var upload=require('./multer');

router.post('/submit_productdetails',upload.any(),function(req,res,next){
    try
    {      // console.log("Files:",req.files)
    var files = req.files.map((item)=>{
      return item.filename
    })
        pool.query("insert into productdetails (categoryid, subcategoryid, brandid, productid, productsubname,description, weight, weighttype, type, packaging, qty, price, offerprice, offertype, picture,concernid) values(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",[req.body.categoryid,req.body.subcategoryid,req.body.brandid,req.body.productid,req.body.productsubname,req.body.description,req.body.weight,req.body.weighttype,req.body.type,req.body.packaging,req.body.qty,req.body.price,req.body.offerprice,req.body.offertype,files+"",req.body.concern],function(error,result){
            if(error)
            { console.log('error',error);
                res.status(200).json({status:false,message:'Server Error: Pls Contact to Database Administrator......'})
            }
            else
            {      console.log(result)
                res.status(200).json({status:true,message:'Product Detail Submitted Succesfully.....'})
            }
        })
    }
    catch(e)
    {    console.log('aaaa',e)
        res.status(200).json({status:false,message:'Server Error: Pls Contact To Server Administrator.....'})
    }
})

router.get('/display_all_productdetail',function(req,res,next){
    try
    {
        pool.query("select P.*,(select C.categoryname from category C where C.categoryid=P.categoryid )as categoryname, (select S.subcategoryname from subcategory S where S.subcategoryid=P.subcategoryid) as subcategoryname,(select B.brandname from brands B where B.brandid=P.brandid)as brandname,(select Pro.productname from products Pro where Pro.productid=P.productid)as productname from productdetails P",function(error,result){
            if (error)
            {   console.log(error)
                res.status(200).json({status:false,message:'Server Error Pls Contact Database Administrator....'})
            }
            else
            {console.log(result)
                res.status(200).json({status:true,message:'Success',data:result})
            }
        })
    }
    catch(e)
    {
        res.status(200).json({status:false,message:'Server Error : Pls Contact Server Administrator..... '})
    }
  
  })
  
router.post('/edit_productdetail_data',function(req, res, next) {
  try{
    pool.query("update productdetails set categoryid=?, subcategoryid=?, brandid=?, productid=?, productsubname=?, weight=?, weighttype=?, type=?, packaging=?, qty=?, price=?, offerprice=?, offertype=?, description=?,concern=? where productdetailid=?",[req.body.categoryid,req.body.subcategoryid,req.body.brandid,req.body.productid,req.body.productsubname,req.body.weight,req.body.weighttype,req.body.type,req.body.packaging,req.body.qty,req.body.price,req.body.offerprice,req.body.offertype,req.body.description,req.body.productdetailid,req.body.concern],function(error,result){
     if(error)
     {  console.log( 'aaaaa',error)
         res.status(200).json({status:false,message:'Server Error:Pls Contact Database Administrator...'})}
     else
     {
        res.status(200).json({status:true,message:'Productdetail Updated successfully'})

     }
    
    })



  }
  catch(e)
  {
    console.log('Error:',e)
    res.status(200).json({status:false,message:'Server Error:Pls Contact Server Administrator...'})
  }

});


router.post('/edit_productdetail_picture',upload.single('picture'), function(req, res, next) {
  try{
    pool.query("update productdetails set picture=? where productdetailid=?",[req.file.filename,req.body.productdetailid],function(error,result){
     if(error)
     {  
         res.status(200).json({status:false,message:'Server Error:Pls Contact Database Administrator...'})}
     else
     {
        res.status(200).json({status:true,message:'Picture Updated Successfully...'})

     }
    
    })



  }
  catch(e)
  {
    console.log('Error:',e)
    res.status(200).json({status:false,message:'Server Error:Pls Contact Server Administrator...'})
  }

});



router.post('/delete_productdetail_data', function(req, res, next) {
  try{
    pool.query("delete from productdetails where productdetailid=?",[req.body.productdetailid],function(error,result){
     if(error)
     {  console.log(error)
         res.status(200).json({status:false,message:'Server Error:Pls Contact Database Administrator...'})}
     else
     {
        res.status(200).json({status:true,message:'Productdetail Deleted Successfully...'})

     }
    
    })



  }
  catch(e)
  {
    console.log('Error:',e)
    res.status(200).json({status:false,message:'Server Error:Pls Contact Server Administrator...'})
  }

});


  
  


module.exports = router;

